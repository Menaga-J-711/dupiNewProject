// backend/routes/hospitals.js
const express = require("express");
const router = express.Router();
const Hospital = require("../models/Hospital");

// Haversine formula to calculate distance (km)
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// POST /api/hospitals/search
router.post("/search", async (req, res) => {
  try {
    const { latitude, longitude, bloodGroup } = req.body;

    if (latitude === undefined || longitude === undefined || !bloodGroup) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    // find hospitals that list the required blood group and have doctors
    const hospitals = await Hospital.find({
      bloodGroups: bloodGroup,
      doctorsAvailable: { $gt: 0 },
    }).lean();

    console.log(`[hospitals/search] matched ${hospitals.length} docs for bloodGroup=${bloodGroup}`);

    // build response objects including bloodGroups
    const nearby = hospitals.map((h) => ({
      id: h._id,
      name: h.name,
      address: h.address,
      city: h.city,
      latitude: h.latitude,
      longitude: h.longitude,
      ambulanceAvailable: !!h.ambulanceAvailable,
      ambulanceNumber: h.ambulanceNumber || null,
      doctorsAvailable: h.doctorsAvailable || 0,
      bloodGroups: Array.isArray(h.bloodGroups) ? h.bloodGroups : [],
      distance: parseFloat(getDistance(latitude, longitude, h.latitude, h.longitude).toFixed(2)),
    }));

    // sort by distance
    nearby.sort((a, b) => a.distance - b.distance);

    // debug log the outgoing object
    console.log("[hospitals/search] sending", nearby.map(h => ({ name: h.name, bloodGroups: h.bloodGroups })));

    return res.json(nearby);
  } catch (err) {
    console.error("Error searching hospitals:", err);
    return res.status(500).json({ error: "Server error while searching hospitals" });
  }
});

module.exports = router;

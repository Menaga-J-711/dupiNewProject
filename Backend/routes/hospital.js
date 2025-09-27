// backend/routes/hospital.js
const express = require("express");
const router = express.Router();
const Hospital = require("../models/Hospital");

// Haversine formula to calculate distance between coordinates
function getDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

// Search hospitals
router.post("/search", async (req, res) => {
  try {
    const { latitude, longitude, bloodGroup } = req.body;

    if (!latitude || !longitude || !bloodGroup) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    let hospitals = await Hospital.find({
      bloodGroupsAvailable: bloodGroup,
    });

    hospitals = hospitals.map((h) => ({
      ...h._doc,
      distance: getDistance(latitude, longitude, h.latitude, h.longitude).toFixed(2),
    }));

    hospitals.sort((a, b) => a.distance - b.distance);

    res.json(hospitals);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

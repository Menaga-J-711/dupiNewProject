const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");

// Get all doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get doctors by hospital name
router.get("/:hospital", async (req, res) => {
  try {
    const { hospital } = req.params;
    const doctors = await Doctor.find({ hospital });
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Bulk add doctors (for seeding)
router.post("/bulk", async (req, res) => {
  try {
    await Doctor.deleteMany();
    const doctors = await Doctor.insertMany(req.body);
    res.status(201).json({ success: true, count: doctors.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

// routes/emergency.js
const express = require("express");
const router = express.Router();
const Emergency = require("../models/Emergency");

// POST - save emergency request
router.post("/", async (req, res) => {
  try {
    const { location, bloodGroup } = req.body;

    if (!location || !bloodGroup) {
      return res.status(400).json({ msg: "Location and blood group are required" });
    }

    const newEmergency = new Emergency({ location, bloodGroup });
    await newEmergency.save();

    res.status(201).json({ msg: "Emergency request saved", data: newEmergency });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET - fetch all emergencies (optional for admin dashboard)
router.get("/", async (req, res) => {
  try {
    const emergencies = await Emergency.find().sort({ createdAt: -1 });
    res.json(emergencies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
    
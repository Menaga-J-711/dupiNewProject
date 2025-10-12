const express = require("express");
const crypto = require("crypto");
const Queue = require("../models/Queue");
const router = express.Router();

// POST: Join secure queue
router.post("/join", async (req, res) => {
  try {
    const { name, doctor } = req.body;

    const token = crypto.createHmac("sha256", "mediKey")
      .update(name + doctor + Date.now().toString())
      .digest("hex");

    const newQueue = new Queue({ name, doctor, queueToken: token });
    await newQueue.save();

    // ✅ Emit event to all connected clients
    req.app.get("io").emit("queueUpdated", { doctor, name });

    res.status(201).json({ success: true, token });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});


// GET: All patients in queue for a doctor
router.get("/:doctor", async (req, res) => {
  try {
    const queue = await Queue.find({ doctor: req.params.doctor }).sort("joinedAt");
    res.json({ success: true, queue });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

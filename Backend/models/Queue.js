const mongoose = require("mongoose");

const QueueSchema = new mongoose.Schema({
  doctor: { type: String, required: true },
  name: { type: String, required: true }, // patient name
  queueToken: { type: String, required: true },
  joinedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Queue", QueueSchema);

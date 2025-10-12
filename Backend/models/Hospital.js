// backend/models/Hospital.js
const mongoose = require("mongoose");

const HospitalSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },

  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },

  ambulanceAvailable: { type: Boolean, default: false },
  ambulanceNumber: { type: String, default: null },

  // ✅ use "bloodGroups" to match your search API
  bloodGroups: [{ type: String }], // e.g. ["A+", "O-", "B+"]

  // ✅ store as a number, so we can filter { $gt: 0 }
  doctorsAvailable: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Hospital", HospitalSchema);

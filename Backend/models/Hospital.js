// backend/models/Hospital.js
const mongoose = require("mongoose");

const HospitalSchema = new mongoose.Schema({
  name: String,
  address: String,
  latitude: Number,
  longitude: Number,
  ambulanceAvailable: { type: Boolean, default: false },
  ambulanceNumber: String,
  bloodGroupsAvailable: [String], // ex: ["A+", "O-", "B+"]
  doctorsAvailable: [String] // ex: ["Cardiologist", "Orthopedic"]
});

module.exports = mongoose.model("Hospital", HospitalSchema);

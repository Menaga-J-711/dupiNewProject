// Backend/models/Doctor.js
const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  experience: { type: Number, required: true },
  hospital: { type: String, required: true }, // link by hospital name
  available: { type: Boolean, default: true },
  image: { type: String, default: "" }
});

module.exports = mongoose.model("Doctor", DoctorSchema);

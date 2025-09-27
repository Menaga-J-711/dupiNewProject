// backend/seedHospitals.js
const mongoose = require("mongoose");
const Hospital = require("./models/Hospital");

mongoose.connect("mongodb://127.0.0.1:27017/hospitalDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const hospitals = [
  {
    name: "City Care Hospital",
    address: "MG Road, Bangalore",
    latitude: 12.9716,
    longitude: 77.5946,
    ambulanceAvailable: true,
    ambulanceNumber: "9876543210",
    bloodGroupsAvailable: ["A+", "O+", "B+"],
    doctorsAvailable: ["Cardiologist", "Neurologist"],
  },
  {
    name: "Green Valley Hospital",
    address: "JP Nagar, Bangalore",
    latitude: 12.9100,
    longitude: 77.5850,
    ambulanceAvailable: false,
    ambulanceNumber: null,
    bloodGroupsAvailable: ["O-", "B-", "AB+"],
    doctorsAvailable: ["Orthopedic", "Pediatrician"],
  },
  {
    name: "Sunrise Hospital",
    address: "Whitefield, Bangalore",
    latitude: 12.9700,
    longitude: 77.7500,
    ambulanceAvailable: true,
    ambulanceNumber: "9123456789",
    bloodGroupsAvailable: ["A-", "O+", "AB-"],
    doctorsAvailable: ["Dermatologist", "Surgeon"],
  },
];

async function seed() {
  await Hospital.deleteMany();
  await Hospital.insertMany(hospitals);
  console.log("✅ Hospitals added!");
  mongoose.connection.close();
}

seed();

const mongoose = require("mongoose");
const Doctor = require("./models/Doctor");

mongoose.connect("mongodb://127.0.0.1:27017/hospitalDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const doctors = [
  // Kovilpatti
  { name: "Dr. A. Kumar", specialization: "Cardiologist", experience: 12, hospital: "Kovilpatti Government Hospital", image: "https://cdn-icons-png.flaticon.com/512/387/387561.png" },
  { name: "Dr. S. Meena", specialization: "Dermatologist", experience: 8, hospital: "Kovilpatti Government Hospital", image: "https://cdn-icons-png.flaticon.com/512/387/387569.png" },
  { name: "Dr. R. Vivek", specialization: "Orthopedic", experience: 15, hospital: "Sri Ram Hospitals", image: "https://cdn-icons-png.flaticon.com/512/414/414927.png" },

  // Rajapalayam
  { name: "Dr. Priya S.", specialization: "Neurologist", experience: 10, hospital: "Rajapalayam Government Medical Center", image: "https://cdn-icons-png.flaticon.com/512/387/387569.png" },
  { name: "Dr. Anil K.", specialization: "Pediatrician", experience: 7, hospital: "Rajapalayam Government Medical Center", image: "https://cdn-icons-png.flaticon.com/512/414/414927.png" },
  { name: "Dr. Meenakshi L.", specialization: "ENT Specialist", experience: 11, hospital: "Shree Meenakshi Hospitals", image: "https://cdn-icons-png.flaticon.com/512/387/387561.png" },

  // Sivakasi
  { name: "Dr. Naveen R.", specialization: "General Surgeon", experience: 13, hospital: "Sivakasi Government Hospital", image: "https://cdn-icons-png.flaticon.com/512/387/387561.png" },
  { name: "Dr. Karthika R.", specialization: "Dermatologist", experience: 6, hospital: "Sivakasi Government Hospital", image: "https://cdn-icons-png.flaticon.com/512/387/387569.png" },
  { name: "Dr. Manohar G.", specialization: "Orthopedic", experience: 9, hospital: "Sri Devi Hospitals", image: "https://cdn-icons-png.flaticon.com/512/414/414927.png" },
];

async function seedDoctors() {
  try {
    await Doctor.deleteMany();
    await Doctor.insertMany(doctors);
    console.log("✅ Doctors seeded successfully!");
    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Error seeding doctors:", err);
    mongoose.connection.close();
  }
}

seedDoctors();

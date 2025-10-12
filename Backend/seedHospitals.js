// backend/seedHospitals.js
const mongoose = require("mongoose");
const Hospital = require("./models/Hospital");

mongoose.connect("mongodb://127.0.0.1:27017/hospitalDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const hospitals = [
  // --- Kovilpatti ---
  {
    name: "Kovilpatti Government Hospital",
    address: "Main Road, Kovilpatti",
    city: "Kovilpatti",
    latitude: 9.1746,
    longitude: 77.8690,
    ambulanceAvailable: true,
    ambulanceNumber: "9876543210",
    bloodGroups: ["A+", "B+", "O+", "AB+"],
    doctorsAvailable: 12
  },
  {
    name: "Sri Ram Hospitals",
    address: "Anna Nagar, Kovilpatti",
    city: "Kovilpatti",
    latitude: 9.1760,
    longitude: 77.8735,
    ambulanceAvailable: true,
    ambulanceNumber: "9012345678",
    bloodGroups: ["A-", "O-", "B+"],
    doctorsAvailable: 8
  },
  {
    name: "Vel Hospital",
    address: "Thiruvalluvar Street, Kovilpatti",
    city: "Kovilpatti",
    latitude: 9.1785,
    longitude: 77.8652,
    ambulanceAvailable: false,
    bloodGroups: ["O+", "AB-", "A+"],
    doctorsAvailable: 6
  },

  // --- Rajapalayam ---
  {
    name: "Rajapalayam Government Medical Center",
    address: "NH-208, Rajapalayam",
    city: "Rajapalayam",
    latitude: 9.4526,
    longitude: 77.5535,
    ambulanceAvailable: true,
    ambulanceNumber: "9876501234",
    bloodGroups: ["A+", "O+", "B-"],
    doctorsAvailable: 15
  },
  {
    name: "Shree Meenakshi Hospitals",
    address: "Meenakshi Nagar, Rajapalayam",
    city: "Rajapalayam",
    latitude: 9.4541,
    longitude: 77.5598,
    ambulanceAvailable: true,
    ambulanceNumber: "9900112233",
    bloodGroupsAvailable: ["B+", "AB+", "O-"],
    doctorsAvailable: 10
  },
  {
    name: "Sundaram Multi Speciality Hospital",
    address: "East Car Street, Rajapalayam",
    city: "Rajapalayam",
    latitude: 9.4482,
    longitude: 77.5509,
    ambulanceAvailable: false,
    bloodGroupsAvailable: ["A+", "B-", "O+"],
    doctorsAvailable: 7
  },

  // --- Sivakasi ---
  {
    name: "Sivakasi Government Hospital",
    address: "Hospital Road, Sivakasi",
    city: "Sivakasi",
    latitude: 9.4549,
    longitude: 77.7970,
    ambulanceAvailable: true,
    ambulanceNumber: "9123456789",
    bloodGroupsAvailable: ["O+", "A-", "AB+"],
    doctorsAvailable: 14
  },
  {
    name: "Sri Devi Hospitals",
    address: "Pandian Nagar, Sivakasi",
    city: "Sivakasi",
    latitude: 9.4601,
    longitude: 77.7922,
    ambulanceAvailable: true,
    ambulanceNumber: "9898989898",
    bloodGroupsAvailable: ["B+", "O+", "A+"],
    doctorsAvailable: 9
  },
  {
    name: "Sivakasi Life Care Center",
    address: "Gandhi Road, Sivakasi",
    city: "Sivakasi",
    latitude: 9.4495,
    longitude: 77.8012,
    ambulanceAvailable: false,
    bloodGroupsAvailable: ["O-", "A+", "B+"],
    doctorsAvailable: 5
  }
];


const seedData = async () => {
  try {
    await connectDB();
    await Hospital.deleteMany(); // Clear old data
    await Hospital.insertMany(hospitals); // Insert new data
    console.log("✅ Hospital data seeded successfully!");
    mongoose.connection.close();
  } catch (error) {
    console.error("❌ Error seeding hospital data:", error);
    mongoose.connection.close();
  }
};

async function seed() {
  await Hospital.deleteMany();
  await Hospital.insertMany(hospitals);
  console.log("✅ Hospitals added!");
  mongoose.connection.close();
}

seed();

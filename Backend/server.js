const express = require("express");
const connectDB = require("./db");
const cors = require("cors");

const appointmentRoutes = require("./routes/appointment");
const emergencyRoutes = require("./routes/emergency"); // ✅ new
const hospitalRoutes = require("./routes/hospital");

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/appointments", appointmentRoutes);
app.use("/api/emergency", emergencyRoutes); // ✅ attach emergency route
app.use("/api/hospitals", hospitalRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

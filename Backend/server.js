const express = require("express");
const connectDB = require("./db");
const cors = require("cors");
const http = require("http"); // new
const { Server } = require("socket.io"); // new

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Create HTTP server for socket.io
const server = http.createServer(app);

// Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000", // your React app URL
    methods: ["GET", "POST"],
  },
});
app.set("io", io);

// When a client connects
io.on("connection", (socket) => {
  console.log("🟢 A user connected:", socket.id);

  // Listen for queue changes
  socket.on("joinQueue", (data) => {
    console.log("📥 Patient joined queue:", data);
    io.emit("queueUpdated", data); // broadcast to all clients
  });

  socket.on("leaveQueue", (data) => {
    console.log("📤 Patient left queue:", data);
    io.emit("queueUpdated", data);
  });

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected:", socket.id);
  });
});

// Import Routes
const appointmentRoutes = require("./routes/appointment");
const emergencyRoutes = require("./routes/emergency");
const hospitalRoutes = require("./routes/hospital");
const doctorRoutes = require("./routes/doctor");
const queueRoutes = require("./routes/queue");

// Use Routes
app.use("/api/appointments", appointmentRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/queue", queueRoutes);

const PORT = 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

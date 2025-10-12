import React, { useState, useEffect } from "react";
import io from "socket.io-client";
import axios from "axios";
import "./Queue.css";

const socket = io("http://localhost:5000");

const Queue = () => {
  const [queue, setQueue] = useState([]);
  const [currentUser, setCurrentUser] = useState("Momuti"); // logged-in user
  const [doctor, setDoctor] = useState("Dr. A. Kumar"); // example doctor

  // Fetch current queue from backend initially
  const fetchQueue = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/queue/${doctor}`);
      if (res.data.success) setQueue(res.data.queue);
    } catch (err) {
      console.error("Error fetching queue:", err);
    }
  };

  useEffect(() => {
    fetchQueue();

    // Listen for real-time updates from socket.io
    socket.on("queueUpdated", (data) => {
      console.log("📡 Queue update received:", data);
      fetchQueue(); // refresh list when someone joins/leaves
    });

    return () => {
      socket.disconnect();
    };
  }, [doctor]);

  const currentPatient = queue.length > 0 ? queue[0].name : "No patient yet";
  const userPosition = queue.findIndex(p => p.name === currentUser) + 1;

  return (
    <div className="queue-container">
      <h1>{doctor} - Patient Queue</h1>

      <div className="current-patient">
        <h2>Currently Consulting:</h2>
        <p>{currentPatient}</p>
      </div>

      <div className="user-position">
        <h2>Your Position in Queue:</h2>
        <p>{userPosition > 0 ? userPosition : "Not in queue"}</p>
      </div>

      <div className="queue-list">
        <h2>Queue List:</h2>
        <ol>
          {queue.map((patient, index) => (
            <li key={patient._id} className={index === 0 ? "current" : ""}>
              {patient.name}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default Queue;

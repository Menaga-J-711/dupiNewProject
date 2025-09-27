import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Queue.css";

const Queue = () => {
  const [queue, setQueue] = useState([]);
  const [currentUser, setCurrentUser] = useState("Momuti"); // Replace with logged-in user
  const [doctor, setDoctor] = useState("Dr. A. Kumar"); // Replace with selected doctor

  // Fetch queue from backend
  const fetchQueue = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/queue/${doctor}`);
      if (res.data.success) {
        setQueue(res.data.queue);
      }
    } catch (err) {
      console.error("Error fetching queue:", err);
    }
  };

  useEffect(() => {
    fetchQueue();
    // Poll every 5 seconds for updates
    const interval = setInterval(fetchQueue, 5000);
    return () => clearInterval(interval);
  }, []);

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

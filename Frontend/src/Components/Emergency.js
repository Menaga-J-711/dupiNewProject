import React, { useState } from "react";
import "./EmergencyPopup.css";

const EmergencyPopup = ({ onClose }) => {
  const [isEmergency, setIsEmergency] = useState(null);
  const [location, setLocation] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");

  const handleYes = () => {
    setIsEmergency(true);
    // Auto-fetch location if possible
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation(`${position.coords.latitude}, ${position.coords.longitude}`);
      });
    }
  };

  const handleNo = () => {
    setIsEmergency(false);
    onClose(); // Close popup if not emergency
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/emergency", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ location, bloodGroup }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Emergency request submitted successfully!");
        console.log("Saved Emergency:", data);
      } else {
        alert("❌ Failed: " + (data.msg || data.error));
      }

      onClose(); // Close popup after submit
    } catch (error) {
      console.error("Error submitting emergency:", error);
      alert("⚠️ Server Error. Please try again.");
    }
  };

  return (
    <div className="popup-overlay">
      <div className="popup-container">
        {isEmergency === null && (
          <>
            <h2>Are you in an Emergency?</h2>
            <div className="popup-buttons">
              <button onClick={handleYes}>Yes</button>
              <button onClick={handleNo}>No</button>
            </div>
          </>
        )}

        {isEmergency === true && (
          <form className="popup-form" onSubmit={handleSubmit}>
            <h2>Emergency Details</h2>

            <label>Location:</label>
            <input
              type="text"
              value={location}
              placeholder="Enter your location"
              onChange={(e) => setLocation(e.target.value)}
              required
            />

            <label>Blood Group:</label>
            <select
              value={bloodGroup}
              onChange={(e) => setBloodGroup(e.target.value)}
              required
            >
              <option value="">Select</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
            </select>

            <button type="submit" className="submit-btn">
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default EmergencyPopup;

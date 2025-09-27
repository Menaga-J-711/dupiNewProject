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

  const [lat, lon] = location.split(",").map((x) => parseFloat(x.trim()));

  try {
    const response = await fetch("http://localhost:5000/api/hospitals/search", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ latitude: lat, longitude: lon, bloodGroup }),
    });

    const data = await response.json();
    console.log("Nearby Hospitals:", data);

    if (data.length === 0) {
      alert("❌ No hospitals found matching your criteria.");
    } else {
      let hospitalList = data.map(
        (h) =>
          `🏥 ${h.name} - ${h.address}\n📏 Distance: ${h.distance} km\n🚑 Ambulance: ${
            h.ambulanceAvailable ? `Yes (${h.ambulanceNumber})` : "No"
          }`
      );
      alert(hospitalList.join("\n\n"));
    }

    onClose();
  } catch (error) {
    console.error("Error searching hospitals:", error);
    alert("⚠️ Server error. Please try again.");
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

            <button type="submit" className="submit-btn">Submit</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default EmergencyPopup;

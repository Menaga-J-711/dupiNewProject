import React, { useState } from "react";
import "./EmergencyPopup.css";
import HospitalListPopup from "./HospitalListPopup"; // ✅ Correct path

const EmergencyPopup = ({ onClose }) => {
  const [isEmergency, setIsEmergency] = useState(null);
  const [location, setLocation] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [hospitalResults, setHospitalResults] = useState([]); // ✅ hospital list
  const [showHospitalList, setShowHospitalList] = useState(false); // ✅ toggle

  const handleYes = () => {
    setIsEmergency(true);
    // Auto-fetch location if possible
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation(`${position.coords.latitude}, ${position.coords.longitude}`);
        },
        () => {
          // fallback dummy location (Chennai)
          setLocation("13.0827, 80.2707");
        }
      );
    } else {
      // fallback if geolocation not supported
      setLocation("13.0827, 80.2707");
    }
  };

  const handleNo = () => {
    setIsEmergency(false);
    onClose(); // Close popup if not emergency
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!location.includes(",")) {
      alert("⚠️ Location not available yet. Please wait or enter manually.");
      return;
    }

    const [lat, lon] = location.split(",").map((x) => parseFloat(x.trim()));

    if (isNaN(lat) || isNaN(lon)) {
      alert("⚠️ Invalid location values.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/hospitals/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ latitude: lat, longitude: lon, bloodGroup }),
      });

      const data = await response.json();
      console.log("Nearby Hospitals:", data);

      if (!Array.isArray(data)) {
        alert("⚠️ Something went wrong: " + (data.msg || data.error));
        return;
      }

      if (data.length === 0) {
        alert("❌ No hospitals found matching your criteria.");
      } else {
        // ✅ Save hospitals to state and open the list popup
        setHospitalResults(data);
        setShowHospitalList(true);
      }
    } catch (err) {
      console.error("Error fetching hospitals:", err);
      alert("⚠️ Error fetching hospitals. Please try again.");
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

        {isEmergency === true && !showHospitalList && (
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

        {/* ✅ Hospital List Popup */}
      {/* ✅ Hospital List Popup */}
{showHospitalList && (
  <HospitalListPopup
    hospitals={hospitalResults}
    onClose={() => setShowHospitalList(false)}
  />
)}

      </div>
    </div>
  );
};

export default EmergencyPopup;

import React from "react";
import "./HospitalListPopup.css";

const HospitalListPopup = ({ hospitals = [], onClose }) => {
  console.log("HospitalListPopup received hospitals:", hospitals);

  return (
    <div className="hospital-popup-overlay">
      <div className="hospital-popup">
        <div className="hospital-popup-header">
          <h2>Nearby Hospitals</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="hospital-list">
          {(!Array.isArray(hospitals) || hospitals.length === 0) ? (
            <p>No hospitals found matching your criteria.</p>
          ) : (
            hospitals.map((h, idx) => (
              <div key={h.id || idx} className="hospital-card">
                <h3>🏥 {h.name}</h3>
                <p><strong>📍 Address:</strong> {h.address}</p>
                <p><strong>📏 Distance:</strong> {h.distance} km</p>

                <p>
                  <strong>🩸 Blood Available:</strong>{" "}
                  {Array.isArray(h.bloodGroups) && h.bloodGroups.length > 0
                    ? h.bloodGroups.join(", ")
                    : "Not available"}
                </p>

                <p>
                  <strong>🚑 Ambulance:</strong>{" "}
                  {h.ambulanceAvailable ? `Yes (${h.ambulanceNumber || "No number"})` : "No"}
                </p>

                <div className="button-group">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.latitude + "," + h.longitude)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="navigate-btn">🗺 Navigate</button>
                  </a>

                  {h.ambulanceAvailable && h.ambulanceNumber && (
                    <button
                      className="ambulance-btn"
                      onClick={() => window.open(`tel:${h.ambulanceNumber}`)}
                    >
                      📞 Call Ambulance
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default HospitalListPopup;

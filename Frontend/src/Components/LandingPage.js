import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [passkey, setPasskey] = useState("");

  const handleJoinQueue = () => {
    setShowModal(true);
  };

  const handleSubmitPasskey = () => {
    if (passkey === "1234") { // dummy passkey
      setShowModal(false);
      navigate("/queue", { state: { passkey } });
    } else {
      alert("Invalid passkey!");
    }
  };

  return (
    <div className="landing-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">MediCare</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/doctors">Find Doctors</Link></li>
          <li><Link to="/bookMyAppointment">Book My Appointment</Link></li>
          <li>
            <button onClick={handleJoinQueue} className="queue-btn">
              Join Queue
            </button>
          </li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/login">Login</Link></li>
        </ul>
      </nav>

      {/* Popup Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Enter Passkey to Join Queue</h2>
            <input
              type="text"
              placeholder="Enter Passkey"
              value={passkey}
              onChange={(e) => setPasskey(e.target.value)}
            />
            <div className="modal-buttons">
              <button onClick={handleSubmitPasskey}>Submit</button>
              <button onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Book Your Doctor Appointment Easily</h1>
          <p>
            Fast, reliable, and convenient appointment booking with top doctors
            at your fingertips.
          </p>
          <div className="hero-buttons">
            <Link to="/doctors" className="btn-primary">Find a Doctor</Link>
            <Link to="/bookMyAppointment" className="btn-secondary">Book My Appointment</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src="/images/doctors-group.png" alt="Doctor-Team" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="feature-list">
          <div className="feature-item">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2910/2910768.png"
              alt="easy"
            />
            <h3>Easy Booking</h3>
            <p>Book appointments anytime, anywhere in just a few clicks.</p>
          </div>
          <div className="feature-item">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2920/2920348.png"
              alt="secure"
            />
            <h3>Secure Data</h3>
            <p>Your personal details and health records are safe with us.</p>
          </div>
          <div className="feature-item">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="top-doctors"
            />
            <h3>Top Doctors</h3>
            <p>Connect with verified, experienced healthcare professionals.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 MediCare. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // import useNavigate
import "./FindDoctors.css";

const FindDoctors = () => {
  const navigate = useNavigate();

  const [doctors] = useState([
  {
    id: 1,
    name: "Dr. A. Kumar",
    specialization: "Cardiologist",
    experience: 12,
    image: "https://cdn-icons-png.flaticon.com/512/387/387561.png"
  },
  {
    id: 2,
    name: "Dr. S. Meena",
    specialization: "Dermatologist",
    experience: 8,
    image: "https://cdn-icons-png.flaticon.com/512/387/387569.png"
  },
  {
    id: 3,
    name: "Dr. R. Vivek",
    specialization: "Orthopedic Surgeon",
    experience: 15,
    // Updated image for better compatibility
    image: "https://cdn-icons-png.flaticon.com/512/414/414927.png"
  },
]);


  // Navigate to booking page with doctor name
  const handleBookAppointment = (doctorName) => {
    navigate(`/book?doctor=${encodeURIComponent(doctorName)}`);
  };

  return (
    <div className="find-doctors-container">
      <h1>Find a Doctor</h1>
      <p>Browse our list of experienced and certified doctors</p>

      <div className="doctor-list">
        {doctors.map((doc) => (
          <div key={doc.id} className="doctor-card">
            <img src={doc.image} alt={doc.name} />
            <h3>{doc.name}</h3>
            <p>{doc.specialization}</p>
            <p>{doc.experience} years of experience</p>
            <button onClick={() => handleBookAppointment(doc.name)}>
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FindDoctors;

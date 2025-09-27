import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";

import LandingPage from "./Components/LandingPage";
import FindDoctors from "./Components/FindDoctors";
import BookAppointment from "./Components/BookAppointment";
import Queue from "./Components/Queue"; 
import EmergencyPopup from "./Components/EmergencyPopup"; // ✅ Import popup

function App() {
  const [showPopup, setShowPopup] = useState(true); // Popup shows on entry

  return (
    <Router>
      {/* ✅ Emergency Popup appears first */}
      {showPopup && <EmergencyPopup onClose={() => setShowPopup(false)} />}

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/doctors" element={<FindDoctors />} />
        <Route path="/bookMyAppointment" element={<BookAppointment />} />
        <Route path="/queue" element={<Queue />} />
      </Routes>
    </Router>
  );
}

export default App;

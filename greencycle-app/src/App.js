import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import ShopkeeperLogin from "./pages/ShopkeeperLogin";
import NGOLogin from "./pages/NGOLogin";
import NGORegister from "./pages/NGORegister"; // import registration 
import ShopkeeperRegister from "./pages/ShopkeeperRegister";
import ShopkeeperDashboard from "./pages/ShopkeeperDashboard";
import NGODashboard from "./pages/NGODashboard";
export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/shopkeeper-register" element={<ShopkeeperRegister />} />
        <Route path="/shopkeeper-login" element={<ShopkeeperLogin />} />
          <Route path="/ngo-register" element={<NGORegister />} />
        <Route path="/ngo-login" element={<NGOLogin />} />
          <Route path="/shopkeeper-dashboard" element={<ShopkeeperDashboard />} />
  <Route path="/ngo-dashboard" element={<NGODashboard />} />

 {/* Add this line */}
      </Routes>
    </Router>
  );
}

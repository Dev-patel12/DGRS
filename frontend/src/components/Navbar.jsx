import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaHome, FaEnvelopeOpenText, FaListAlt, FaUser, FaSignOutAlt } from "react-icons/fa";
import "./Navbar.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  const closeNavbar = () => {
    setIsOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/" onClick={closeNavbar}>DGRS</Link>
      </div>

      <div className="menu-icon" onClick={toggleNavbar}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={isOpen ? "navbar-links active" : "navbar-links"}>
        <li><Link to="/home" onClick={closeNavbar}><FaHome /> Home</Link></li>
        <li><Link to="/submit-complaint" onClick={closeNavbar}><FaEnvelopeOpenText /> Submit</Link></li>
        <li><Link to="/my-complaints" onClick={closeNavbar}><FaListAlt /> My Complaints</Link></li>
        <li><Link to="/profile" onClick={closeNavbar}><FaUser /> Profile</Link></li>
        <li><Link to="/about-us" onClick={closeNavbar}><FaUser /> About Us</Link></li>
        <li><Link to="/logout" onClick={closeNavbar}><FaSignOutAlt /> Logout</Link></li>
      </ul>
    </nav>
  );
}
    
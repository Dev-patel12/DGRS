import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaComments,
  FaClipboardList,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import "./AdminSidebar.css";

export default function AdminSidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <>
      {/* Hamburger Button */}
      <button className="hamburger-btn" onClick={toggleSidebar}>
        <FaBars />
      </button>

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={toggleSidebar}>
          <FaTimes />
        </button>
        <h2 className="sidebar-title">Admin Panel</h2>
        <ul className="sidebar-menu">
          <li onClick={() => navigate("/admin/dashboard")}>
            <FaTachometerAlt className="menu-icon" /> <span>Dashboard</span>
          </li>
          <li onClick={() => navigate("/admin/users")}>
            <FaUsers className="menu-icon" /> <span>Manage Users</span>
          </li>
          <li onClick={() => navigate("/admin/complain")}>
            <FaClipboardList className="menu-icon" /> <span>Complaints</span>
          </li>
          <li onClick={() => navigate("/admin/feedback")}>
            <FaComments className="menu-icon" /> <span>Feedback</span>
          </li>
         
        </ul>
      </aside>
    </>
  );
}

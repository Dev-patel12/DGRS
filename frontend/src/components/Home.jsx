import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Home.css";

export default function Home() {
  const location = useLocation();
  const name = location.state?.name || "Unknown Student";

  return (
    <>
      <Navbar />
      <div className="home-container">
        <div className="home-content">
          <h1 className="welcome">Welcome, {name}</h1>
          <p className="subtitle">
            You're now logged in to the <strong>Student Grievance Redressal System</strong>.
          </p>

          {/* Core Features */}
          <div className="features">
            <div className="feature-card">
              <h4>📨 Easy Submission</h4>
              <p>Raise any issue or concern directly from your dashboard.</p>
            </div>
            <div className="feature-card">
              <h4>📊 Track Progress</h4>
              <p>View real-time updates on the status of your complaints.</p>
            </div>
            <div className="feature-card">
              <h4>🔒 Secure & Private</h4>
              <p>Your identity and data are fully protected within the system.</p>
            </div>
            <div className="feature-card">
              <h4>💡 Suggestion Box</h4>
              <p>Have ideas to improve college life? Submit suggestions directly.</p>
            </div>
            <div className="feature-card">
              <h4>📚 Awareness Center</h4>
              <p>Read about your rights and institutional policies.</p>
            </div>
            <div className="feature-card">
              <h4>👥 Anonymous Complaints</h4>
              <p>Report sensitive matters without revealing your identity.</p>
            </div>
          </div>

          {/* Quote or Awareness */}
          <p className="quote">
            “Your voice matters. Let’s work together to build a better campus environment.”
          </p>

          {/* Additional Awareness Section */}
          <div className="info-box">
            <h3>Why Use This System?</h3>
            <ul>
              <li>✔ Quick resolution of academic, administrative, and harassment-related issues.</li>
              <li>✔ Transparent communication between students and authorities.</li>
              <li>✔ No fear of retaliation – all data is securely handled.</li>
              <li>✔ Track your complaint status from anywhere, anytime.</li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

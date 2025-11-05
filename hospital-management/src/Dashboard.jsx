import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="page">
      <h2>🏥 Dashboard</h2>
      <p>Welcome to Hospital Management Panel</p>

      <div className="dashboard-cards">
        <Link to="/patients" className="card">👥 Patients</Link>
        <Link to="/doctors" className="card">🩺 Doctors</Link>
        <Link to="/appointments" className="card">📅 Appointments</Link>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import "./App.css";
import Dashboard from "./Dashboard";

export default function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/doctors" element={<Doctors />} />
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

/* Header */
function Header() {
  return (
    <header className="header">
      <h1>🏥 HMS</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  );
}

/* Home */
function Home() {
  return (
    <div className="page">
      <h2>Welcome to Our Hospital</h2>
      <p>Your health is our priority ❤️</p>
    </div>
  );
}

/* Login */
function Login() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    const response = await fetch("http://localhost:8095/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: user, password: pass }),
    });

    const result = await response.text();

    if (result === "Login successful") {
      navigate("/dashboard");
    } else {
      setError("❌ Incorrect username or password");
    }
  };

  return (
    <div className="page">
      <h2>🔐 Login</h2>
      <input type="text" placeholder="Username" value={user} onChange={(e) => setUser(e.target.value)} />
      <input type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      {error && <p className="error">{error}</p>}
      <p>New user? <Link to="/signup">Signup</Link></p>
    </div>
  );
}

/* Signup */
function Signup() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleSignup = async () => {
    await fetch("http://localhost:8095/api/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: user, password: pass }),
    });
    navigate("/login");
  };

  return (
    <div className="page">
      <h2>📝 Signup</h2>
      <input type="text" placeholder="Create Username" value={user} onChange={(e) => setUser(e.target.value)} />
      <input type="password" placeholder="Create Password" value={pass} onChange={(e) => setPass(e.target.value)} />
      <button onClick={handleSignup}>Signup</button>
    </div>
  );
}

/* Simple Pages */
function Patients() { return <div className="page"><h2>👥 Patients</h2></div>; }
function Doctors() { return <div className="page"><h2>🩺 Doctors</h2></div>; }
function Appointments() { return <div className="page"><h2>📅 Appointments</h2></div>; }
function About() { return <div className="page"><h2>ℹ️ About</h2></div>; }

function Footer() {
  return (
    <footer className="footer">
      © 2025 Hospital Management System
    </footer>
  );
}

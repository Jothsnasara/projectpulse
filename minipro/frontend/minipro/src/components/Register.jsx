import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/auth.css";
import logo from "../assets/projectpulse-logo.png"; // <-- Add your logo here

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("member");
  const [error, setError] = useState("");

  const isValidGmail = (email) => /^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email);

  const handleRegister = async () => {
    setError("");

    if (!name || !email || !username || !password) {
      setError("All fields are required");
      return;
    }

    if (!isValidGmail(email)) {
      setError("Please use a valid Gmail address (example@gmail.com)");
      return;
    }

    try {
      await axios.post("http://localhost:5000/register", {
        name,
        email,
        username,
        password,
        role,
      });

      navigate("/verify-otp", { state: { username } });
    } catch (err) {
      const msg = err.response?.data?.message;
      setError(msg === "Username or email already exists"
        ? "Username or email already exists"
        : "Registration failed. Please try again.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        {/* Logo */}
        <img src={logo} alt="ProjectPulse Logo" className="auth-logo" />

        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join ProjectPulse</p>

        {error && <p className="auth-error">{error}</p>}

        <input
           className="auth-input"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="auth-input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="auth-input"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          className="auth-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          className="auth-input"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="member">Team Member</option>
          <option value="manager">Project Manager</option>
          <option value="admin">Admin</option>
        </select>

        <button className="auth-button" onClick={handleRegister}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;

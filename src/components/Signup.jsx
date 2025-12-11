// src/components/Signup.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      return alert("Please enter username and password");
    }

    // Remove any stale login flag (safety)
    localStorage.removeItem("login");

    // Save only user credentials (demo). DO NOT set "login" here.
    const user = { username: username.trim(), password: password };
    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful! Please login.");
    navigate("/login"); // go to login — do not auto-login
  };

  return (
    <div style={{ maxWidth: 420, margin: "2rem auto" }}>
      <h2>Signup</h2>
      <form onSubmit={handleSignup} style={{ display: "grid", gap: 8 }}>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Username"
          autoComplete="username"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          autoComplete="new-password"
        />
        <Link to='/login'>Login</Link>
        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default Signup;

// src/components/NavBar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function NavBar() {
  const navigate = useNavigate();
  const isAuth = localStorage.getItem("login") === "true";
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.removeItem("login");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <nav style={{ padding: 12, borderBottom: "1px solid #ddd", display: "flex", gap: 12, alignItems: "center" }}>
      {isAuth ? (
        <>
          <Link to="/todo">Todo</Link>
          <Link to="/search">Search</Link>
          <div style={{ marginLeft: "auto" }}>
            <span style={{ marginRight: 12 }}>{username ? `Hi, ${username}` : null}</span>
            <button onClick={handleLogout}>Logout</button>
          </div>
        </>
      ) : (
        <>
          <Link to="/login">Login</Link>
          <Link to="/signup">Signup</Link>
        </>
      )}
    </nav>
  );
}

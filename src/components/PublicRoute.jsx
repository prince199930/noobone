// PublicRoute.jsx
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PublicRoute = () => {
  const isAuth = localStorage.getItem("login") === "true";
  return isAuth ? <Navigate to="/todo" replace /> : <Outlet />;
};

export default PublicRoute;

import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import "./Spinner.css";

const ProtectedRoute = ({ children }) => {
  const user = useSelector((state) => state.user);

  if (!user.isAuthenticated) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;

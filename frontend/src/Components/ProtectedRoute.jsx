/** @format */

import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function ProtectedRoute() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to='/' replace />;
  }

  try {
    const decodedToken = jwtDecode(token);

    //verifier si le toke est expirés

    if (decodedToken.exp * 1000 < Date.now()) {
      localStorage.removeItem("token");
      return <Navigate to='/' replace />;
    }
    return <Outlet />;
  } catch (error) {
    localStorage.removeItem("token");
    return <Navigate to='/' replace />;
  }
}

export default ProtectedRoute;

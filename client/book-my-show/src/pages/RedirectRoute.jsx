import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import Loader from "../components/Loader";

const RedirectRoute = () => {
  const { userData, loading } = useSelector((state) => state.user);

  if (loading) {
    return <Loader />;
  }

  return <Navigate to={userData ? "/home" : "/login"} replace />;
};

export default RedirectRoute;
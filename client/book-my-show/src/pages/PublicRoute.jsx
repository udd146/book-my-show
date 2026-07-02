import { Loader } from "lucide-react";
import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
    const { userData, loading } = useSelector((state) => state.user);
     
    if (loading) {
        return  <Loader/>
    }

    if (userData) {
        return <Navigate to="/home" replace />;
    }

    return children;
};

export default PublicRoute;
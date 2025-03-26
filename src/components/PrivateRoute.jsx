import React from "react";
import { Navigate, useLocation, Outlet } from "react-router-dom";
import { useAuth } from "../contexts/Auth.context";

const PrivateRoute = () => {
  const { isAuthed, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen text-xl">
        Loading...
      </div>
    );
  }

  if (!isAuthed) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  if (user && user.role) {
    const role = user.role.toLowerCase();

    if (role === "admin") {
      if (location.pathname !== "/adminpanel") {
        return <Navigate to="/adminpanel" replace />;
      }
    } else {
      if (location.pathname === "/adminpanel") {
        return <Navigate to="/selectsite" replace />;
      }
      if (location.pathname === "/kpi" && role !== "manager") {
        return <Navigate to="/selectsite" replace />;
      }
    }
  }

  return <Outlet />;
};

export default PrivateRoute;

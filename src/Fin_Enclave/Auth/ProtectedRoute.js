import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

// This component protects pages that require user authentication.
const ProtectedRoute = () => {
  // Gets the current authentication status from AuthContext.
  const { isAuthenticated } = useAuth();

  // If the user is not logged in, redirect them to the Login page.
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If the user is logged in, display the requested page.
  return <Outlet />;
};

export default ProtectedRoute;
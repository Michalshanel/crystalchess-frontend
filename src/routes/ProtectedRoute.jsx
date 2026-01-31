// src/routes/ProtectedRoute.jsx
import { Navigate, useLocation } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { Spin } from "antd";
import { AUTH_ROUTES } from "./routePaths";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading, user } = useAuthStore();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Spin size="large" tip="Loading..." />
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated || !user) {
    return (
      <Navigate to={AUTH_ROUTES.LOGIN} state={{ from: location }} replace />
    );
  }

  // Check if email is verified
  if (user && !user.emailVerified) {
    // You can optionally redirect to a "verify email" page
    // For now, we'll allow access but you can uncomment below
    // return <Navigate to="/verify-email-required" replace />;
  }

  return children;
};

export default ProtectedRoute;

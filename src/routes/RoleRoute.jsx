// src/routes/RoleRoute.jsx
import { Navigate } from "react-router-dom";
import useAuthStore from "../store/authStore";
import { Result, Button } from "antd";
import { Link } from "react-router-dom";
import { PUBLIC_ROUTES } from "./routePaths";

const RoleRoute = ({ children, allowedRoles = [] }) => {
  const { user, isAuthenticated } = useAuthStore();

  // If not authenticated, this should be caught by ProtectedRoute
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Get user role - backend sends userType in UPPERCASE
  const userRole = user?.userType?.toLowerCase();

  // Check if user has required role
  const hasRequiredRole =
    allowedRoles.length === 0 ||
    allowedRoles.map((role) => role.toLowerCase()).includes(userRole);

  if (!hasRequiredRole) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          padding: "20px",
        }}
      >
        <Result
          status="403"
          title="403"
          subTitle="Sorry, you are not authorized to access this page."
          extra={
            <Link to={PUBLIC_ROUTES.HOME}>
              <Button type="primary">Back Home</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return children;
};

export default RoleRoute;

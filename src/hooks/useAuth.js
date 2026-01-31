// src/hooks/useAuth.js
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { message } from "antd";
import useAuthStore from "@/store/authStore";
import {
  AUTH_ROUTES,
  PLAYER_ROUTES,
  ORGANIZER_ROUTES,
  ADMIN_ROUTES,
} from "@/routes/routePaths";
import {
  isAdmin,
  isOrganizer,
  isPlayer,
  isOrganizerApproved,
} from "@/lib/permissions";

const useAuth = () => {
  const navigate = useNavigate();
  const {
    user,
    accessToken,
    isAuthenticated,
    login: storeLogin,
    logout: storeLogout,
    updateUser,
  } = useAuthStore();

  // Login handler
  const login = useCallback(
    (userData, tokens) => {
      storeLogin(userData, tokens);
      message.success(`Welcome back, ${userData.user?.fullName || "User"}!`);
    },
    [storeLogin]
  );

  // Logout handler
  const logout = useCallback(() => {
    storeLogout();
    message.success("Logged out successfully");
    navigate(AUTH_ROUTES.LOGIN);
  }, [storeLogout, navigate]);

  // Get dashboard route based on user role
  const getDashboardRoute = useCallback(() => {
    if (!user) return AUTH_ROUTES.LOGIN;

    if (isAdmin(user)) {
      return ADMIN_ROUTES.DASHBOARD;
    } else if (isOrganizer(user)) {
      if (isOrganizerApproved(user)) {
        return ORGANIZER_ROUTES.DASHBOARD;
      } else {
        return "/organizer/pending-approval";
      }
    } else if (isPlayer(user)) {
      return PLAYER_ROUTES.DASHBOARD;
    }

    return "/";
  }, [user]);

  // Navigate to dashboard
  const goToDashboard = useCallback(() => {
    const dashboardRoute = getDashboardRoute();
    navigate(dashboardRoute);
  }, [getDashboardRoute, navigate]);

  // Check if user has specific role
  const hasRole = useCallback(
    (role) => {
      if (!user) return false;
      return user.userType === role;
    },
    [user]
  );

  // Check if user is authenticated
  const checkAuth = useCallback(() => {
    return isAuthenticated && !!accessToken;
  }, [isAuthenticated, accessToken]);

  // Require authentication
  const requireAuth = useCallback(
    (redirectTo = AUTH_ROUTES.LOGIN) => {
      if (!checkAuth()) {
        message.warning("Please login to continue");
        navigate(redirectTo);
        return false;
      }
      return true;
    },
    [checkAuth, navigate]
  );

  // Require specific role
  const requireRole = useCallback(
    (requiredRole, redirectTo = "/403") => {
      if (!checkAuth()) {
        message.warning("Please login to continue");
        navigate(AUTH_ROUTES.LOGIN);
        return false;
      }

      if (!hasRole(requiredRole)) {
        message.error("You do not have permission to access this page");
        navigate(redirectTo);
        return false;
      }

      return true;
    },
    [checkAuth, hasRole, navigate]
  );

  // Update user profile
  const updateProfile = useCallback(
    (updates) => {
      updateUser(updates);
      message.success("Profile updated successfully");
    },
    [updateUser]
  );

  return {
    // State
    user,
    accessToken,
    isAuthenticated,

    // Actions
    login,
    logout,
    updateProfile,
    goToDashboard,

    // Checkers
    checkAuth,
    hasRole,
    requireAuth,
    requireRole,

    // Role helpers
    isAdmin: isAdmin(user),
    isOrganizer: isOrganizer(user),
    isPlayer: isPlayer(user),
    isOrganizerApproved: isOrganizerApproved(user),

    // User info
    userName: user?.fullName || "",
    userEmail: user?.email || "",
    userRole: user?.userType || "",

    // Routes
    getDashboardRoute,
  };
};

export default useAuth;

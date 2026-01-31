// src/hooks/usePermissions.js
import { useCallback } from "react";
import useAuthStore from "@/store/authStore";
import usePermissionStore from "@/store/permissionStore";
import { hasPermission, hasRole, canAccessRoute } from "@/lib/permissions";

/**
 * Hook for checking user permissions and roles
 */
const usePermissions = () => {
  const { user } = useAuthStore();
  const {
    getPermission,
    isOnlinePaymentEnabled,
    isOfflinePaymentEnabled,
    canOrganizerEditEvent,
    canOrganizerDeleteEvent,
    isMaintenanceMode,
  } = usePermissionStore();

  // Check if user has specific permission
  const checkPermission = useCallback(
    (permission) => {
      return hasPermission(user, permission);
    },
    [user]
  );

  // Check if user has specific role
  const checkRole = useCallback(
    (role) => {
      return hasRole(user, role);
    },
    [user]
  );

  // Check if user can access route
  const checkRouteAccess = useCallback(
    (requiredRole) => {
      return canAccessRoute(user, requiredRole);
    },
    [user]
  );

  // System-level permission checks
  const canMakeOnlinePayment = useCallback(() => {
    return isOnlinePaymentEnabled();
  }, [isOnlinePaymentEnabled]);

  const canMakeOfflinePayment = useCallback(() => {
    return isOfflinePaymentEnabled();
  }, [isOfflinePaymentEnabled]);

  const canEditEvent = useCallback(() => {
    if (!user) return false;
    if (user.userType === "admin") return true;
    if (user.userType === "organizer") return canOrganizerEditEvent();
    return false;
  }, [user, canOrganizerEditEvent]);

  const canDeleteEvent = useCallback(() => {
    if (!user) return false;
    if (user.userType === "admin") return true;
    if (user.userType === "organizer") return canOrganizerDeleteEvent();
    return false;
  }, [user, canOrganizerDeleteEvent]);

  const isSystemInMaintenance = useCallback(() => {
    return isMaintenanceMode();
  }, [isMaintenanceMode]);

  return {
    // Permission checks
    checkPermission,
    checkRole,
    checkRouteAccess,

    // Specific permission checks
    canMakeOnlinePayment,
    canMakeOfflinePayment,
    canEditEvent,
    canDeleteEvent,
    isSystemInMaintenance,

    // Raw getter
    getPermission,
  };
};

export default usePermissions;

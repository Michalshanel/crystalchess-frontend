// src/features/admin/hooks/usePermissions.js
import { useCallback, useEffect } from "react";
import { message } from "antd";
import usePermissionStore from "@/store/permissionStore";

const usePermissions = () => {
  const {
    permissions,
    loading,
    error,
    fetchSettings,
    updatePermission,
    togglePermission,
    updateMultiplePermissions,
    resetPermissions,
    getPermission,
    getAllPermissions,
    isFeatureEnabled,
    clearError,
  } = usePermissionStore();

  // Fetch settings on first use
  useEffect(() => {
    if (Object.keys(permissions).length === 0 && !loading) {
      fetchSettings().catch(() => {});
    }
  }, [permissions, loading, fetchSettings]);

  // Toggle permission with feedback (async)
  const handleToggle = useCallback(
    async (key) => {
      try {
        await togglePermission(key);
        message.success("Permission updated");
      } catch {
        message.error("Failed to update permission");
      }
    },
    [togglePermission]
  );

  // Update permission value with feedback (async)
  const handleUpdate = useCallback(
    async (key, value) => {
      try {
        await updatePermission(key, value);
        message.success("Setting updated");
      } catch {
        message.error("Failed to update setting");
      }
    },
    [updatePermission]
  );

  // Batch update permissions (async)
  const handleBatchUpdate = useCallback(
    async (newPermissions) => {
      try {
        await updateMultiplePermissions(newPermissions);
        message.success("Permissions updated");
      } catch {
        message.error("Failed to update permissions");
      }
    },
    [updateMultiplePermissions]
  );

  // Reset to defaults (async)
  const handleReset = useCallback(async () => {
    try {
      await resetPermissions();
      message.success("Permissions reset to defaults");
    } catch {
      message.error("Failed to reset permissions");
    }
  }, [resetPermissions]);

  // Specific permission getters
  const canOrganizerEditEvent = useCallback(
    () => getPermission("allowOrganizerEventEdit"),
    [getPermission]
  );

  const canOrganizerDeleteEvent = useCallback(
    () => getPermission("allowOrganizerEventDelete"),
    [getPermission]
  );

  const canCancelBooking = useCallback(
    () => getPermission("allowBookingCancellation"),
    [getPermission]
  );

  const canProcessRefund = useCallback(
    () => getPermission("allowRefunds"),
    [getPermission]
  );

  const isOnlinePaymentEnabled = useCallback(
    () => getPermission("enableOnlinePayment"),
    [getPermission]
  );

  const isOfflinePaymentEnabled = useCallback(
    () => getPermission("enableOfflinePayment"),
    [getPermission]
  );

  const isPlatformFeeEnabled = useCallback(
    () => getPermission("platformFeeEnabled"),
    [getPermission]
  );

  const getPlatformFeeAmount = useCallback(
    () => getPermission("platformFeeAmount") || 10,
    [getPermission]
  );

  const isMaintenanceMode = useCallback(
    () => getPermission("maintenanceMode"),
    [getPermission]
  );

  const canRegisterNewUsers = useCallback(
    () => getPermission("allowNewRegistrations"),
    [getPermission]
  );

  const canCreateNewEvents = useCallback(
    () => getPermission("allowNewEventCreation"),
    [getPermission]
  );

  const canMakeNewBookings = useCallback(
    () => getPermission("allowNewBookings"),
    [getPermission]
  );

  const isGoogleLoginEnabled = useCallback(
    () => getPermission("enableGoogleLogin"),
    [getPermission]
  );

  const isFlashNewsEnabled = useCallback(
    () => getPermission("enableFlashNews"),
    [getPermission]
  );

  const areFeaturedEventsEnabled = useCallback(
    () => getPermission("enableFeaturedEvents"),
    [getPermission]
  );

  // Check if any payment method is enabled
  const isAnyPaymentEnabled = useCallback(() => {
    return isOnlinePaymentEnabled() || isOfflinePaymentEnabled();
  }, [isOnlinePaymentEnabled, isOfflinePaymentEnabled]);

  // Get all enabled features
  const getEnabledFeatures = useCallback(() => {
    const allPermissions = getAllPermissions();
    return Object.entries(allPermissions)
      .filter(([key, value]) => value === true && key.startsWith("enable"))
      .map(([key]) => key);
  }, [getAllPermissions]);

  // Get all disabled features
  const getDisabledFeatures = useCallback(() => {
    const allPermissions = getAllPermissions();
    return Object.entries(allPermissions)
      .filter(([key, value]) => value === false && key.startsWith("enable"))
      .map(([key]) => key);
  }, [getAllPermissions]);

  return {
    // Raw data
    permissions,
    loading,
    error,

    // Actions
    handleToggle,
    handleUpdate,
    handleBatchUpdate,
    handleReset,
    fetchSettings,
    clearError,

    // Getters
    getPermission,
    getAllPermissions,
    isFeatureEnabled,

    // Specific permission checks
    canOrganizerEditEvent,
    canOrganizerDeleteEvent,
    canCancelBooking,
    canProcessRefund,
    isOnlinePaymentEnabled,
    isOfflinePaymentEnabled,
    isPlatformFeeEnabled,
    getPlatformFeeAmount,
    isMaintenanceMode,
    canRegisterNewUsers,
    canCreateNewEvents,
    canMakeNewBookings,
    isGoogleLoginEnabled,
    isFlashNewsEnabled,
    areFeaturedEventsEnabled,

    // Computed checks
    isAnyPaymentEnabled,
    getEnabledFeatures,
    getDisabledFeatures,
  };
};

export default usePermissions;

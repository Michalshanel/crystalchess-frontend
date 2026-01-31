// src/hooks/usePushNotifications.js
import { useEffect, useCallback } from "react";
import { message } from "antd";
import useNotificationStore from "@/store/notificationStore";

/**
 * Hook for managing browser push notifications
 */
const usePushNotifications = () => {
  const {
    pushPermission,
    setPushPermission,
    requestPushPermission,
    showPushNotification,
  } = useNotificationStore();

  // Check if browser supports notifications
  const isSupported = "Notification" in window;

  // Initialize notification permission state
  useEffect(() => {
    if (isSupported) {
      setPushPermission(Notification.permission);
    }
  }, [isSupported, setPushPermission]);

  // Request permission
  const requestPermission = useCallback(async () => {
    if (!isSupported) {
      message.warning("Your browser does not support notifications");
      return false;
    }

    try {
      const permission = await requestPushPermission();

      if (permission) {
        message.success("Notifications enabled successfully");
      } else {
        message.info("Notification permission denied");
      }

      return permission;
    } catch (error) {
      console.error("Error requesting notification permission:", error);
      message.error("Failed to request notification permission");
      return false;
    }
  }, [isSupported, requestPushPermission]);

  // Send notification
  const sendNotification = useCallback(
    (title, options = {}) => {
      if (!isSupported) {
        console.warn("Push notifications not supported");
        return;
      }

      if (Notification.permission !== "granted") {
        console.warn("Push notification permission not granted");
        return;
      }

      try {
        showPushNotification(title, {
          icon: "/logo.png",
          badge: "/logo.png",
          vibrate: [200, 100, 200],
          ...options,
        });
      } catch (error) {
        console.error("Error sending notification:", error);
      }
    },
    [isSupported, showPushNotification]
  );

  // Send notification with click handler
  const sendClickableNotification = useCallback(
    (title, options = {}, onClick) => {
      if (!isSupported || Notification.permission !== "granted") {
        return;
      }

      try {
        const notification = new Notification(title, {
          icon: "/logo.png",
          badge: "/logo.png",
          vibrate: [200, 100, 200],
          ...options,
        });

        if (onClick) {
          notification.onclick = (event) => {
            event.preventDefault();
            window.focus();
            onClick();
            notification.close();
          };
        }
      } catch (error) {
        console.error("Error sending clickable notification:", error);
      }
    },
    [isSupported]
  );

  return {
    // State
    isSupported,
    permission: pushPermission,
    isEnabled: pushPermission === "granted",
    isDenied: pushPermission === "denied",

    // Actions
    requestPermission,
    sendNotification,
    sendClickableNotification,
  };
};

export default usePushNotifications;

/**
 * Usage Example:
 *
 * const { isEnabled, requestPermission, sendNotification } = usePushNotifications();
 *
 * // Request permission
 * const handleEnableNotifications = async () => {
 *   await requestPermission();
 * };
 *
 * // Send notification
 * sendNotification('New Booking', {
 *   body: 'You have a new tournament booking!',
 *   tag: 'booking-123',
 * });
 *
 * // Send clickable notification
 * sendClickableNotification(
 *   'Payment Received',
 *   { body: 'Click to view details' },
 *   () => navigate('/bookings')
 * );
 */

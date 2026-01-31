// src/components/notifications/PushNotificationManager.jsx
import { useEffect } from "react";
import { message } from "antd";
import notificationService from "../../api/services/notification.service";
import { useAuthStore } from "../../store/authStore";

const PushNotificationManager = () => {
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) return;

    // Check if service workers and push notifications are supported
    if (!("serviceWorker" in navigator) || !("PushManager" in window)) {
      return;
    }

    const registerPushNotifications = async () => {
      try {
        // Register service worker
        const registration = await navigator.serviceWorker.register("/sw.js");

        // Request notification permission
        const permission = await Notification.requestPermission();

        if (permission === "granted") {
          // Subscribe to push notifications
          const vapidPublicKey = import.meta.env.VITE_VAPID_PUBLIC_KEY;

          if (!vapidPublicKey) {
            console.warn("VAPID public key not configured");
            return;
          }

          const subscription = await registration.pushManager.subscribe({
            userVisibleOnly: true,
            applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
          });

          // Send subscription to server
          await notificationService.subscribeToPush(subscription);
        }
      } catch (error) {
        console.error("Error setting up push notifications:", error);
      }
    };

    registerPushNotifications();

    // Listen for push messages
    navigator.serviceWorker.addEventListener("message", (event) => {
      if (event.data && event.data.type === "PUSH_NOTIFICATION") {
        message.info({
          content: event.data.notification.body,
          duration: 5,
        });
      }
    });

    return () => {
      // Cleanup
      navigator.serviceWorker.removeEventListener("message", () => {});
    };
  }, [isAuthenticated]);

  return null; // This component doesn't render anything
};

// Helper function to convert VAPID key
function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export default PushNotificationManager;

// src/api/services/notification.service.js
import apiClient from "../axios.config";

const notificationService = {
  // Flash News (Public)
  getActiveFlashNews: async () => {
    const response = await apiClient.get("/notifications/flash-news/active");
    return response.data;
  },

  // Flash News Management (Admin)
  createFlashNews: async (data) => {
    const response = await apiClient.post("/notifications/flash-news", data);
    return response.data;
  },

  getAllFlashNews: async (params) => {
    const response = await apiClient.get("/notifications/flash-news", {
      params,
    });
    return response.data;
  },

  updateFlashNews: async (id, data) => {
    const response = await apiClient.put(
      `/notifications/flash-news/${id}`,
      data
    );
    return response.data;
  },

  toggleFlashNewsStatus: async (id) => {
    const response = await apiClient.patch(
      `/notifications/flash-news/${id}/toggle`
    );
    return response.data;
  },

  deleteFlashNews: async (id) => {
    const response = await apiClient.delete(`/notifications/flash-news/${id}`);
    return response.data;
  },

  // Email Templates (Admin)
  getEmailTemplates: async () => {
    const response = await apiClient.get("/notifications/email-templates");
    return response.data;
  },

  createEmailTemplate: async (data) => {
    const response = await apiClient.post(
      "/notifications/email-templates",
      data
    );
    return response.data;
  },

  updateEmailTemplate: async (id, data) => {
    const response = await apiClient.put(
      `/notifications/email-templates/${id}`,
      data
    );
    return response.data;
  },

  deleteEmailTemplate: async (id) => {
    const response = await apiClient.delete(
      `/notifications/email-templates/${id}`
    );
    return response.data;
  },

  testEmailTemplate: async (id, recipientEmail) => {
    const response = await apiClient.post(
      `/notifications/email-templates/${id}/test`,
      {
        recipientEmail,
      }
    );
    return response.data;
  },

  // Push Notifications
  subscribeToPush: async (subscription) => {
    const response = await apiClient.post("/notifications/push/subscribe", {
      subscription,
    });
    return response.data;
  },

  unsubscribeFromPush: async (endpoint) => {
    const response = await apiClient.post("/notifications/push/unsubscribe", {
      endpoint,
    });
    return response.data;
  },

  sendPushNotification: async (data) => {
    const response = await apiClient.post("/notifications/push/send", data);
    return response.data;
  },

  // In-App Notifications
  getNotifications: async (params) => {
    const response = await apiClient.get("/notifications", { params });
    return response.data;
  },

  markAsRead: async (notificationId) => {
    const response = await apiClient.patch(
      `/notifications/${notificationId}/read`
    );
    return response.data;
  },

  markAllAsRead: async () => {
    const response = await apiClient.put("/notifications/read-all");
    return response.data;
  },

  deleteNotification: async (notificationId) => {
    const response = await apiClient.delete(`/notifications/${notificationId}`);
    return response.data;
  },

  getUnreadCount: async () => {
    const response = await apiClient.get("/notifications/unread-count");
    return response.data;
  },

  // Notification Preferences
  getNotificationPreferences: async () => {
    const response = await apiClient.get("/notifications/preferences");
    return response.data;
  },

  updateNotificationPreferences: async (preferences) => {
    const response = await apiClient.put(
      "/notifications/preferences",
      preferences
    );
    return response.data;
  },

  // Bulk Notifications (Admin)
  sendBulkEmail: async (data) => {
    const response = await apiClient.post("/notifications/bulk-email", data);
    return response.data;
  },

  sendBulkSMS: async (data) => {
    const response = await apiClient.post("/notifications/bulk-sms", data);
    return response.data;
  },
};

export default notificationService;

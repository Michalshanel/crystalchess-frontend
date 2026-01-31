// src/api/services/user.service.js
import apiClient from "../axios.config";

const userService = {
  // Get User Profile
  getProfile: async () => {
    const response = await apiClient.get("/users/profile");
    return response.data;
  },

  // Update User Profile
  updateProfile: async (data) => {
    const response = await apiClient.put("/users/profile", data);
    return response.data;
  },

  // Upload Profile Picture
  uploadProfilePicture: async (file) => {
    const formData = new FormData();
    formData.append("profilePicture", file);

    const response = await apiClient.post("/users/profile/picture", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  // Get User Statistics
  getStatistics: async () => {
    const response = await apiClient.get("/users/statistics");
    return response.data;
  },

  // Update Notification Preferences
  updateNotificationPreferences: async (preferences) => {
    const response = await apiClient.put(
      "/users/notification-preferences",
      preferences
    );
    return response.data;
  },

  // Update Privacy Settings
  updatePrivacySettings: async (settings) => {
    const response = await apiClient.put("/users/privacy-settings", settings);
    return response.data;
  },

  // Delete Account
  deleteAccount: async (password) => {
    const response = await apiClient.delete("/users/account", {
      data: { password },
    });
    return response.data;
  },
};

export default userService;

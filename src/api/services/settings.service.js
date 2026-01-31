// src/api/services/settings.service.js
import apiClient from "../axios.config";

const settingsService = {
  // Get all settings (admin only)
  getAllSettings: async () => {
    const response = await apiClient.get("/settings");
    return response.data;
  },

  // Get single setting
  getSetting: async (key) => {
    const response = await apiClient.get(`/settings/${key}`);
    return response.data;
  },

  // Update single setting
  updateSetting: async (key, value) => {
    const response = await apiClient.put(`/settings/${key}`, { value });
    return response.data;
  },

  // Bulk update settings
  updateMultipleSettings: async (settings) => {
    const response = await apiClient.put("/settings", { settings });
    return response.data;
  },

  // Reset to defaults
  resetToDefaults: async () => {
    const response = await apiClient.post("/settings/reset");
    return response.data;
  },

  // Get settings by category
  getSettingsByCategory: async (category) => {
    const response = await apiClient.get(`/settings/category/${category}`);
    return response.data;
  },

  // Check if feature is enabled (public)
  checkFeature: async (key) => {
    const response = await apiClient.get(`/settings/check/${key}`);
    return response.data;
  },

  // Get public settings (no auth required)
  getPublicSettings: async () => {
    const response = await apiClient.get("/settings/public");
    return response.data;
  },

  // Refresh cache
  refreshCache: async () => {
    const response = await apiClient.post("/settings/refresh-cache");
    return response.data;
  },
};

export default settingsService;

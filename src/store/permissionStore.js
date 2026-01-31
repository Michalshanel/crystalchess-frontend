import { create } from "zustand";
import settingsService from "../api/services/settings.service";

// Local cache for public settings (non-authenticated users)
let publicSettingsCache = null;
let publicCacheTimestamp = null;
const PUBLIC_CACHE_TTL = 2 * 60 * 1000; // 2 minutes

const usePermissionStore = create((set, get) => ({
  // State
  permissions: {},
  loading: false,
  error: null,
  lastFetched: null,

  // Fetch all settings from backend (admin only)
  fetchSettings: async () => {
    set({ loading: true, error: null });
    try {
      const settings = await settingsService.getAllSettings();
      set({
        permissions: settings,
        loading: false,
        lastFetched: Date.now(),
      });
      return settings;
    } catch (error) {
      set({
        loading: false,
        error: error.message || "Failed to fetch settings",
      });
      throw error;
    }
  },

  // Fetch public settings (no auth required)
  fetchPublicSettings: async () => {
    // Return from cache if valid
    if (publicSettingsCache && publicCacheTimestamp) {
      if (Date.now() - publicCacheTimestamp < PUBLIC_CACHE_TTL) {
        set({ permissions: { ...get().permissions, ...publicSettingsCache } });
        return publicSettingsCache;
      }
    }

    try {
      const settings = await settingsService.getPublicSettings();
      publicSettingsCache = settings;
      publicCacheTimestamp = Date.now();
      set({ permissions: { ...get().permissions, ...settings } });
      return settings;
    } catch (error) {
      console.error("Failed to fetch public settings:", error);
      return {};
    }
  },

  // Update single permission
  updatePermission: async (key, value) => {
    const previousValue = get().permissions[key];

    // Optimistic update
    set((state) => ({
      permissions: { ...state.permissions, [key]: value },
    }));

    try {
      await settingsService.updateSetting(key, value);
      return true;
    } catch (error) {
      // Rollback on error
      set((state) => ({
        permissions: { ...state.permissions, [key]: previousValue },
        error: error.message || "Failed to update setting",
      }));
      throw error;
    }
  },

  // Toggle permission (for boolean settings)
  togglePermission: async (key) => {
    const currentValue = get().permissions[key];
    return get().updatePermission(key, !currentValue);
  },

  // Bulk update permissions
  updateMultiplePermissions: async (settings) => {
    const previousPermissions = { ...get().permissions };

    // Optimistic update
    set((state) => ({
      permissions: { ...state.permissions, ...settings },
    }));

    try {
      const updated = await settingsService.updateMultipleSettings(settings);
      set({ permissions: updated });
      return updated;
    } catch (error) {
      // Rollback on error
      set({
        permissions: previousPermissions,
        error: error.message || "Failed to update settings",
      });
      throw error;
    }
  },

  // Reset to defaults
  resetPermissions: async () => {
    set({ loading: true });
    try {
      const settings = await settingsService.resetToDefaults();
      set({ permissions: settings, loading: false });
      return settings;
    } catch (error) {
      set({
        loading: false,
        error: error.message || "Failed to reset settings",
      });
      throw error;
    }
  },

  // Get single permission value
  getPermission: (key) => {
    return get().permissions[key];
  },

  // Get all permissions
  getAllPermissions: () => {
    return get().permissions;
  },

  // Check if feature is enabled
  isFeatureEnabled: (featureName) => {
    const permission = get().permissions[featureName];
    return permission === true;
  },

  // Set permissions directly (used for initial load)
  setPermissions: (permissions) => {
    set({ permissions });
  },

  // Clear error
  clearError: () => {
    set({ error: null });
  },

  // Set loading state
  setLoading: (loading) => {
    set({ loading });
  },

  // Invalidate cache (force refetch)
  invalidateCache: () => {
    publicSettingsCache = null;
    publicCacheTimestamp = null;
    set({ lastFetched: null });
  },
}));

export default usePermissionStore;

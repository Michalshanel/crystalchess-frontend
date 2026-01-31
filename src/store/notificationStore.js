import { create } from "zustand";

const useNotificationStore = create((set, get) => ({
  // State
  notifications: [],
  unreadCount: 0,
  notificationDrawerVisible: false,

  // Flash news
  flashNews: [],
  flashNewsVisible: true,

  // Push notification permission
  pushPermission: "default", // 'default' | 'granted' | 'denied'

  // Actions - Notifications
  setNotifications: (notifications) => {
    const unreadCount = notifications.filter((n) => !n.isRead).length;
    set({ notifications, unreadCount });
  },

  addNotification: (notification) => {
    set((state) => ({
      notifications: [notification, ...state.notifications],
      unreadCount: notification.isRead
        ? state.unreadCount
        : state.unreadCount + 1,
    }));
  },

  markAsRead: (notificationId) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.notificationId === notificationId ? { ...n, isRead: true } : n
      ),
      unreadCount: Math.max(0, state.unreadCount - 1),
    }));
  },

  markAllAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
      unreadCount: 0,
    }));
  },

  deleteNotification: (notificationId) => {
    set((state) => {
      const notification = state.notifications.find(
        (n) => n.notificationId === notificationId
      );
      const wasUnread = notification && !notification.isRead;

      return {
        notifications: state.notifications.filter(
          (n) => n.notificationId !== notificationId
        ),
        unreadCount: wasUnread
          ? Math.max(0, state.unreadCount - 1)
          : state.unreadCount,
      };
    });
  },

  clearNotifications: () => {
    set({ notifications: [], unreadCount: 0 });
  },

  toggleNotificationDrawer: () => {
    set((state) => ({
      notificationDrawerVisible: !state.notificationDrawerVisible,
    }));
  },

  setNotificationDrawerVisible: (visible) => {
    set({ notificationDrawerVisible: visible });
  },

  // Actions - Flash News
  setFlashNews: (flashNews) => {
    set({ flashNews });
  },

  addFlashNews: (news) => {
    set((state) => ({
      flashNews: [news, ...state.flashNews],
    }));
  },

  removeFlashNews: (newsId) => {
    set((state) => ({
      flashNews: state.flashNews.filter((n) => n.id !== newsId),
    }));
  },

  setFlashNewsVisible: (visible) => {
    set({ flashNewsVisible: visible });
  },

  toggleFlashNewsVisible: () => {
    set((state) => ({
      flashNewsVisible: !state.flashNewsVisible,
    }));
  },

  // Actions - Push Notifications
  setPushPermission: (permission) => {
    set({ pushPermission: permission });
  },

  requestPushPermission: async () => {
    if (!("Notification" in window)) {
      console.log("This browser does not support notifications");
      return false;
    }

    if (Notification.permission === "granted") {
      set({ pushPermission: "granted" });
      return true;
    }

    if (Notification.permission !== "denied") {
      const permission = await Notification.requestPermission();
      set({ pushPermission: permission });
      return permission === "granted";
    }

    set({ pushPermission: "denied" });
    return false;
  },

  showPushNotification: (title, options = {}) => {
    if (Notification.permission === "granted") {
      new Notification(title, {
        icon: "/logo.png",
        badge: "/logo.png",
        ...options,
      });
    }
  },

  // Getters
  getNotifications: () => get().notifications,
  getUnreadCount: () => get().unreadCount,
  isNotificationDrawerVisible: () => get().notificationDrawerVisible,
  getFlashNews: () => get().flashNews,
  isFlashNewsVisible: () => get().flashNewsVisible,
  getPushPermission: () => get().pushPermission,
  isPushEnabled: () => get().pushPermission === "granted",
}));

export default useNotificationStore;

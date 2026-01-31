import { create } from "zustand";
import { persist } from "zustand/middleware";

const useUIStore = create(
  persist(
    (set, get) => ({
      // Sidebar state
      sidebarCollapsed: false,
      sidebarVisible: true,

      // Theme state
      theme: "light",

      // Loading state
      globalLoading: false,

      // Modal state
      activeModal: null,
      modalData: null,

      // Drawer state
      activeDrawer: null,
      drawerData: null,

      // Breadcrumb state
      breadcrumbs: [],

      // Page title
      pageTitle: "",

      // Actions - Sidebar
      toggleSidebar: () => {
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed }));
      },

      setSidebarCollapsed: (collapsed) => {
        set({ sidebarCollapsed: collapsed });
      },

      setSidebarVisible: (visible) => {
        set({ sidebarVisible: visible });
      },

      // Actions - Theme
      setTheme: (theme) => {
        set({ theme });
        document.documentElement.setAttribute("data-theme", theme);
      },

      toggleTheme: () => {
        const newTheme = get().theme === "light" ? "dark" : "light";
        set({ theme: newTheme });
        document.documentElement.setAttribute("data-theme", newTheme);
      },

      // Actions - Loading
      setGlobalLoading: (loading) => {
        set({ globalLoading: loading });
      },

      // Actions - Modal
      openModal: (modalName, data = null) => {
        set({ activeModal: modalName, modalData: data });
      },

      closeModal: () => {
        set({ activeModal: null, modalData: null });
      },

      // Actions - Drawer
      openDrawer: (drawerName, data = null) => {
        set({ activeDrawer: drawerName, drawerData: data });
      },

      closeDrawer: () => {
        set({ activeDrawer: null, drawerData: null });
      },

      // Actions - Breadcrumb
      setBreadcrumbs: (breadcrumbs) => {
        set({ breadcrumbs });
      },

      addBreadcrumb: (breadcrumb) => {
        set((state) => ({
          breadcrumbs: [...state.breadcrumbs, breadcrumb],
        }));
      },

      clearBreadcrumbs: () => {
        set({ breadcrumbs: [] });
      },

      // Actions - Page Title
      setPageTitle: (title) => {
        set({ pageTitle: title });
        document.title = title ? `${title} - CrystalChess` : "CrystalChess";
      },

      // Getters
      isSidebarCollapsed: () => get().sidebarCollapsed,
      isSidebarVisible: () => get().sidebarVisible,
      getTheme: () => get().theme,
      isGlobalLoading: () => get().globalLoading,
      getActiveModal: () => get().activeModal,
      getModalData: () => get().modalData,
      getActiveDrawer: () => get().activeDrawer,
      getDrawerData: () => get().drawerData,
      getBreadcrumbs: () => get().breadcrumbs,
      getPageTitle: () => get().pageTitle,
    }),
    {
      name: "ui-storage",
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        theme: state.theme,
      }),
    }
  )
);

export default useUIStore;

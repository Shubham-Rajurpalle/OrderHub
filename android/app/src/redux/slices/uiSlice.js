import { createSlice } from "@reduxjs/toolkit";

// Initial state
const initialState = {
  theme: "light",
  language: "en",
  notifications: {
    enabled: true,
    sound: true,
    vibration: true,
    orderUpdates: true,
    lowStockAlerts: true,
    promotions: false,
  },
  navigation: {
    activeTab: "Dashboard",
    previousRoute: null,
  },
  modals: {
    createOrder: false,
    addProduct: false,
    profile: false,
    settings: false,
  },
  loading: {
    global: false,
    auth: false,
    orders: false,
    inventory: false,
  },
  alerts: [],
  toast: {
    visible: false,
    message: "",
    type: "info", // 'success', 'error', 'warning', 'info'
    duration: 3000,
  },
  filters: {
    orders: {
      status: "all",
      dateRange: null,
      channel: "all",
    },
    inventory: {
      category: "all",
      stockStatus: "all",
    },
  },
  search: {
    orders: "",
    inventory: "",
    global: "",
  },
  preferences: {
    currency: "INR",
    dateFormat: "DD/MM/YYYY",
    timeFormat: "24h",
    compactView: false,
    autoRefresh: true,
    refreshInterval: 30000, // 30 seconds
  },
  connectivity: {
    isOnline: true,
    lastSync: null,
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    // Theme
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === "light" ? "dark" : "light";
    },

    // Language
    setLanguage: (state, action) => {
      state.language = action.payload;
    },

    // Notifications
    setNotifications: (state, action) => {
      state.notifications = { ...state.notifications, ...action.payload };
    },
    toggleNotification: (state, action) => {
      const { key } = action.payload;
      state.notifications[key] = !state.notifications[key];
    },

    // Navigation
    setActiveTab: (state, action) => {
      state.navigation.previousRoute = state.navigation.activeTab;
      state.navigation.activeTab = action.payload;
    },
    setPreviousRoute: (state, action) => {
      state.navigation.previousRoute = action.payload;
    },

    // Modals
    openModal: (state, action) => {
      const { modalName } = action.payload;
      state.modals[modalName] = true;
    },
    closeModal: (state, action) => {
      const { modalName } = action.payload;
      state.modals[modalName] = false;
    },
    closeAllModals: (state) => {
      Object.keys(state.modals).forEach((modal) => {
        state.modals[modal] = false;
      });
    },

    // Loading states
    setGlobalLoading: (state, action) => {
      state.loading.global = action.payload;
    },
    setLoading: (state, action) => {
      const { key, value } = action.payload;
      state.loading[key] = value;
    },

    // Alerts
    addAlert: (state, action) => {
      const alert = {
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        ...action.payload,
      };
      state.alerts.unshift(alert);

      // Keep only last 50 alerts
      if (state.alerts.length > 50) {
        state.alerts = state.alerts.slice(0, 50);
      }
    },
    removeAlert: (state, action) => {
      const { id } = action.payload;
      state.alerts = state.alerts.filter((alert) => alert.id !== id);
    },
    clearAlerts: (state) => {
      state.alerts = [];
    },
    markAlertAsRead: (state, action) => {
      const { id } = action.payload;
      const alert = state.alerts.find((alert) => alert.id === id);
      if (alert) {
        alert.read = true;
      }
    },

    // Toast
    showToast: (state, action) => {
      const { message, type = "info", duration = 3000 } = action.payload;
      state.toast = {
        visible: true,
        message,
        type,
        duration,
      };
    },
    hideToast: (state) => {
      state.toast.visible = false;
    },

    // Filters
    setOrderFilters: (state, action) => {
      state.filters.orders = { ...state.filters.orders, ...action.payload };
    },
    setInventoryFilters: (state, action) => {
      state.filters.inventory = {
        ...state.filters.inventory,
        ...action.payload,
      };
    },
    resetFilters: (state, action) => {
      const { section } = action.payload;
      if (section === "orders") {
        state.filters.orders = initialState.filters.orders;
      } else if (section === "inventory") {
        state.filters.inventory = initialState.filters.inventory;
      }
    },

    // Search
    setSearch: (state, action) => {
      const { section, query } = action.payload;
      state.search[section] = query;
    },
    clearSearch: (state, action) => {
      const { section } = action.payload;
      if (section) {
        state.search[section] = "";
      } else {
        state.search = initialState.search;
      }
    },

    // Preferences
    setPreferences: (state, action) => {
      state.preferences = { ...state.preferences, ...action.payload };
    },
    setPreference: (state, action) => {
      const { key, value } = action.payload;
      state.preferences[key] = value;
    },

    // Connectivity
    setOnlineStatus: (state, action) => {
      state.connectivity.isOnline = action.payload;
    },
    setLastSync: (state, action) => {
      state.connectivity.lastSync = action.payload || new Date().toISOString();
    },

    // Reset UI state
    resetUI: (state) => {
      return initialState;
    },
  },
});

export const {
  // Theme
  setTheme,
  toggleTheme,

  // Language
  setLanguage,

  // Notifications
  setNotifications,
  toggleNotification,

  // Navigation
  setActiveTab,
  setPreviousRoute,

  // Modals
  openModal,
  closeModal,
  closeAllModals,

  // Loading
  setGlobalLoading,
  setLoading,

  // Alerts
  addAlert,
  removeAlert,
  clearAlerts,
  markAlertAsRead,

  // Toast
  showToast,
  hideToast,

  // Filters
  setOrderFilters,
  setInventoryFilters,
  resetFilters,

  // Search
  setSearch,
  clearSearch,

  // Preferences
  setPreferences,
  setPreference,

  // Connectivity
  setOnlineStatus,
  setLastSync,

  // Reset
  resetUI,
} = uiSlice.actions;

export default uiSlice.reducer;

// Selectors
export const selectTheme = (state) => state.ui.theme;
export const selectLanguage = (state) => state.ui.language;
export const selectNotifications = (state) => state.ui.notifications;
export const selectNavigation = (state) => state.ui.navigation;
export const selectModals = (state) => state.ui.modals;
export const selectLoading = (state) => state.ui.loading;
export const selectAlerts = (state) => state.ui.alerts;
export const selectUnreadAlerts = (state) =>
  state.ui.alerts.filter((alert) => !alert.read);
export const selectToast = (state) => state.ui.toast;
export const selectFilters = (state) => state.ui.filters;
export const selectSearch = (state) => state.ui.search;
export const selectPreferences = (state) => state.ui.preferences;
export const selectConnectivity = (state) => state.ui.connectivity;
export const selectIsOnline = (state) => state.ui.connectivity.isOnline;

// Complex selectors
export const selectIsModalOpen = (modalName) => (state) =>
  state.ui.modals[modalName] || false;

export const selectIsLoading = (key) => (state) =>
  state.ui.loading[key] || false;

export const selectActiveFilters = (section) => (state) =>
  state.ui.filters[section] || {};

export const selectSearchQuery = (section) => (state) =>
  state.ui.search[section] || "";

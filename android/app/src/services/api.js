import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

// Base URL - update this with your actual API endpoint
const BASE_URL = __DEV__
  ? Platform.OS === "android"
    ? "http://10.0.2.2:3000/api" // Android emulator
    : "http://localhost:3000/api" // iOS simulator
  : "https://your-production-api.com/api";

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Token management
const TOKEN_KEY = "auth_token";
const REFRESH_TOKEN_KEY = "refresh_token";

const getToken = async () => {
  try {
    return await AsyncStorage.getItem(TOKEN_KEY);
  } catch (error) {
    console.error("Error getting token:", error);
    return null;
  }
};

const setToken = async (token) => {
  try {
    if (token) {
      await AsyncStorage.setItem(TOKEN_KEY, token);
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      await AsyncStorage.removeItem(TOKEN_KEY);
      delete api.defaults.headers.common["Authorization"];
    }
  } catch (error) {
    console.error("Error setting token:", error);
  }
};

const getRefreshToken = async () => {
  try {
    return await AsyncStorage.getItem(REFRESH_TOKEN_KEY);
  } catch (error) {
    console.error("Error getting refresh token:", error);
    return null;
  }
};

const setRefreshToken = async (refreshToken) => {
  try {
    if (refreshToken) {
      await AsyncStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
    } else {
      await AsyncStorage.removeItem(REFRESH_TOKEN_KEY);
    }
  } catch (error) {
    console.error("Error setting refresh token:", error);
  }
};

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add request timestamp for debugging
    config.metadata = { startTime: new Date() };

    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error("Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor for handling token refresh and errors
api.interceptors.response.use(
  (response) => {
    // Log response time
    const endTime = new Date();
    const duration = endTime - response.config.metadata.startTime;
    console.log(
      `API Response: ${response.config.method?.toUpperCase()} ${
        response.config.url
      } - ${response.status} (${duration}ms)`
    );

    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Handle network errors
    if (!error.response) {
      console.error("Network error:", error.message);
      return Promise.reject({
        message: "Network error. Please check your internet connection.",
        type: "NETWORK_ERROR",
      });
    }

    const { status } = error.response;

    // Handle 401 unauthorized (token expired)
    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await getRefreshToken();
        if (refreshToken) {
          const response = await axios.post(`${BASE_URL}/auth/refresh`, {
            refreshToken,
          });

          const { token: newToken } = response.data;
          await setToken(newToken);

          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        console.error("Token refresh failed:", refreshError);
        // Clear tokens and redirect to login
        await clearTokens();
        // You might want to emit an event here to trigger logout in your app
      }
    }

    // Handle other HTTP errors
    const errorMessage =
      error.response?.data?.message || getErrorMessage(status);
    console.error(`API Error: ${status} - ${errorMessage}`);

    return Promise.reject({
      message: errorMessage,
      status,
      data: error.response?.data,
    });
  }
);

// Helper function to get user-friendly error messages
const getErrorMessage = (status) => {
  switch (status) {
    case 400:
      return "Invalid request. Please check your data.";
    case 401:
      return "Authentication failed. Please login again.";
    case 403:
      return "You do not have permission to perform this action.";
    case 404:
      return "The requested resource was not found.";
    case 422:
      return "Validation error. Please check your input.";
    case 429:
      return "Too many requests. Please try again later.";
    case 500:
      return "Server error. Please try again later.";
    case 503:
      return "Service unavailable. Please try again later.";
    default:
      return "Something went wrong. Please try again.";
  }
};

// Helper function to clear all tokens
const clearTokens = async () => {
  try {
    await AsyncStorage.multiRemove([TOKEN_KEY, REFRESH_TOKEN_KEY]);
    delete api.defaults.headers.common["Authorization"];
  } catch (error) {
    console.error("Error clearing tokens:", error);
  }
};

// API methods
const apiService = {
  // Auth endpoints
  auth: {
    login: (credentials) => api.post("/auth/login", credentials),
    register: (userData) => api.post("/auth/register", userData),
    logout: () => api.post("/auth/logout"),
    refreshToken: (refreshToken) => api.post("/auth/refresh", { refreshToken }),
    verifyToken: () => api.get("/auth/verify"),
    forgotPassword: (email) => api.post("/auth/forgot-password", { email }),
    resetPassword: (data) => api.post("/auth/reset-password", data),
    updateProfile: (profileData) => api.put("/auth/profile", profileData),
    changePassword: (passwordData) =>
      api.patch("/auth/change-password", passwordData),
  },

  // Orders endpoints
  orders: {
    getAll: (params) => api.get("/orders", { params }),
    getById: (id) => api.get(`/orders/${id}`),
    create: (orderData) => api.post("/orders", orderData),
    update: (id, orderData) => api.put(`/orders/${id}`, orderData),
    updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
    delete: (id) => api.delete(`/orders/${id}`),
    getStats: () => api.get("/orders/stats"),
    getDashboardStats: () => api.get("/orders/stats/dashboard"),
    bulkUpdate: (data) => api.patch("/orders/bulk-update", data),
    export: (params) => api.get("/orders/export", { params }),
  },

  // Products endpoints
  products: {
    getAll: (params) => api.get("/products", { params }),
    getById: (id) => api.get(`/products/${id}`),
    create: (productData) => api.post("/products", productData),
    update: (id, productData) => api.put(`/products/${id}`, productData),
    delete: (id) => api.delete(`/products/${id}`),
    updateStock: (id, stockData) =>
      api.patch(`/products/${id}/stock`, stockData),
    getStats: () => api.get("/products/stats"),
    getCategories: () => api.get("/products/categories"),
    bulkUpdate: (data) => api.patch("/products/bulk-update", data),
    import: (csvData) => api.post("/products/import", csvData),
    export: (params) => api.get("/products/export", { params }),
  },

  // Analytics endpoints
  analytics: {
    getSales: (params) => api.get("/analytics/sales", { params }),
    getRevenue: (params) => api.get("/analytics/revenue", { params }),
    getTopProducts: (params) => api.get("/analytics/top-products", { params }),
    getCustomerStats: (params) => api.get("/analytics/customers", { params }),
  },

  // Notifications endpoints
  notifications: {
    getAll: (params) => api.get("/notifications", { params }),
    markAsRead: (id) => api.patch(`/notifications/${id}/read`),
    markAllAsRead: () => api.patch("/notifications/mark-all-read"),
    updateSettings: (settings) => api.put("/notifications/settings", settings),
  },

  // File upload
  upload: {
    single: (file, type) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", type);

      return api.post("/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    },
    multiple: (files, type) => {
      const formData = new FormData();
      files.forEach((file, index) => {
        formData.append("files", file);
      });
      formData.append("type", type);

      return api.post("/upload/multiple", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    },
  },
};

// Initialize token on app start
const initializeAuth = async () => {
  const token = await getToken();
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }
};

// Call initialize function
initializeAuth();

// Export utilities
export { setToken, setRefreshToken, clearTokens, getToken, getRefreshToken };

// Export the configured axios instance and API service
export { apiService };
export default api;

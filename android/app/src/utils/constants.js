// Order Status Constants
export const ORDER_STATUS = {
  PENDING: "pending",
  VERIFIED: "verified",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
};

export const ORDER_STATUS_COLORS = {
  [ORDER_STATUS.PENDING]: "#FF9500",
  [ORDER_STATUS.VERIFIED]: "#007AFF",
  [ORDER_STATUS.SHIPPED]: "#5856D6",
  [ORDER_STATUS.DELIVERED]: "#34C759",
  [ORDER_STATUS.CANCELLED]: "#FF3B30",
};

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.PENDING]: "Pending",
  [ORDER_STATUS.VERIFIED]: "Verified",
  [ORDER_STATUS.SHIPPED]: "Shipped",
  [ORDER_STATUS.DELIVERED]: "Delivered",
  [ORDER_STATUS.CANCELLED]: "Cancelled",
};

// Order Channels
export const CHANNELS = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    icon: "logo-whatsapp",
    color: "#25D366",
  },
  {
    id: "telegram",
    name: "Telegram",
    icon: "paper-plane-outline",
    color: "#0088CC",
  },
  {
    id: "phone",
    name: "Phone Call",
    icon: "call-outline",
    color: "#007AFF",
  },
  {
    id: "website",
    name: "Website",
    icon: "globe-outline",
    color: "#34C759",
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: "logo-instagram",
    color: "#E4405F",
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: "logo-facebook",
    color: "#1877F2",
  },
  {
    id: "in_person",
    name: "In Person",
    icon: "person-outline",
    color: "#8E8E93",
  },
];

// Product Categories
export const PRODUCT_CATEGORIES = [
  {
    id: "electronics",
    name: "Electronics",
    icon: "phone-portrait-outline",
    color: "#007AFF",
  },
  {
    id: "clothing",
    name: "Clothing",
    icon: "shirt-outline",
    color: "#FF3B30",
  },
  {
    id: "food_beverages",
    name: "Food & Beverages",
    icon: "restaurant-outline",
    color: "#FF9500",
  },
  {
    id: "home_garden",
    name: "Home & Garden",
    icon: "home-outline",
    color: "#34C759",
  },
  {
    id: "books",
    name: "Books",
    icon: "book-outline",
    color: "#5856D6",
  },
  {
    id: "toys_games",
    name: "Toys & Games",
    icon: "game-controller-outline",
    color: "#FF2D92",
  },
  {
    id: "health_beauty",
    name: "Health & Beauty",
    icon: "heart-outline",
    color: "#FF3B30",
  },
  {
    id: "sports",
    name: "Sports & Outdoors",
    icon: "basketball-outline",
    color: "#FF9500",
  },
  {
    id: "automotive",
    name: "Automotive",
    icon: "car-outline",
    color: "#8E8E93",
  },
  {
    id: "other",
    name: "Other",
    icon: "ellipsis-horizontal-circle-outline",
    color: "#666",
  },
];

// Payment Methods
export const PAYMENT_METHODS = [
  {
    id: "cash",
    name: "Cash on Delivery",
    icon: "cash-outline",
    color: "#34C759",
  },
  {
    id: "upi",
    name: "UPI",
    icon: "card-outline",
    color: "#007AFF",
  },
  {
    id: "card",
    name: "Credit/Debit Card",
    icon: "card-outline",
    color: "#5856D6",
  },
  {
    id: "bank_transfer",
    name: "Bank Transfer",
    icon: "business-outline",
    color: "#FF9500",
  },
  {
    id: "wallet",
    name: "Digital Wallet",
    icon: "wallet-outline",
    color: "#FF3B30",
  },
];

// Currency
export const CURRENCY = {
  symbol: "₹",
  code: "INR",
  name: "Indian Rupee",
};

// App Configuration
export const APP_CONFIG = {
  name: "OrderHub",
  version: "1.0.0",
  supportEmail: "support@orderhub.com",
  websiteUrl: "https://orderhub.com",
  privacyPolicyUrl: "https://orderhub.com/privacy",
  termsUrl: "https://orderhub.com/terms",
};

// API Configuration
export const API_CONFIG = {
  timeout: 10000,
  retryAttempts: 3,
  retryDelay: 1000,
};

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: "auth_token",
  REFRESH_TOKEN: "refresh_token",
  USER_DATA: "user_data",
  APP_SETTINGS: "app_settings",
  THEME: "theme",
  LANGUAGE: "language",
  ONBOARDING_COMPLETED: "onboarding_completed",
};

// Theme Colors
export const COLORS = {
  primary: "#007AFF",
  secondary: "#5856D6",
  success: "#34C759",
  warning: "#FF9500",
  error: "#FF3B30",
  info: "#007AFF",

  // Neutral colors
  white: "#FFFFFF",
  black: "#000000",
  gray100: "#F8F9FA",
  gray200: "#E1E5E9",
  gray300: "#DEE2E6",
  gray400: "#CED4DA",
  gray500: "#8E8E93",
  gray600: "#666666",
  gray700: "#495057",
  gray800: "#343A40",
  gray900: "#212529",

  // Background colors
  background: "#F8F9FA",
  surface: "#FFFFFF",

  // Text colors
  textPrimary: "#333333",
  textSecondary: "#666666",
  textMuted: "#999999",

  // Border colors
  border: "#E1E5E9",
  borderLight: "#F0F0F0",

  // Status colors for orders
  pending: "#FF9500",
  verified: "#007AFF",
  shipped: "#5856D6",
  delivered: "#34C759",
  cancelled: "#FF3B30",
};

// Typography
export const TYPOGRAPHY = {
  fontSizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    "2xl": 24,
    "3xl": 28,
    "4xl": 32,
  },
  fontWeights: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
  },
};

// Screen Dimensions
export const SCREEN_DIMENSIONS = {
  padding: 20,
  margin: 16,
  borderRadius: 12,
  headerHeight: 60,
  tabBarHeight: 80,
};

// Animation Durations
export const ANIMATION_DURATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};

// Validation Rules
export const VALIDATION = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  phone: /^\+?[\d\s\-\(\)]{10,}$/,
  indianPhone: /^[6-9]\d{9}$/,
  pincode: /^\d{6}$/,
  password: {
    minLength: 6,
    maxLength: 50,
  },
  name: {
    minLength: 2,
    maxLength: 50,
  },
  businessName: {
    minLength: 2,
    maxLength: 100,
  },
};

// Date Formats
export const DATE_FORMATS = {
  display: "DD/MM/YYYY",
  displayWithTime: "DD/MM/YYYY hh:mm A",
  api: "YYYY-MM-DD",
  apiWithTime: "YYYY-MM-DD HH:mm:ss",
};

// Pagination
export const PAGINATION = {
  defaultLimit: 20,
  maxLimit: 100,
};

// File Upload
export const FILE_UPLOAD = {
  maxSize: 5 * 1024 * 1024, // 5MB
  allowedTypes: ["image/jpeg", "image/png", "image/gif"],
  allowedExtensions: [".jpg", ".jpeg", ".png", ".gif"],
};

// Notification Types
export const NOTIFICATION_TYPES = {
  ORDER_CREATED: "order_created",
  ORDER_UPDATED: "order_updated",
  STOCK_LOW: "stock_low",
  STOCK_OUT: "stock_out",
  PAYMENT_RECEIVED: "payment_received",
  SYSTEM_UPDATE: "system_update",
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: "Please check your internet connection and try again.",
  VALIDATION_ERROR: "Please check your input and try again.",
  AUTH_ERROR: "Authentication failed. Please login again.",
  PERMISSION_ERROR: "You do not have permission to perform this action.",
  SERVER_ERROR: "Something went wrong on our end. Please try again later.",
  NOT_FOUND: "The requested resource was not found.",
  TIMEOUT_ERROR: "Request timed out. Please try again.",
};

// Success Messages
export const SUCCESS_MESSAGES = {
  ORDER_CREATED: "Order created successfully!",
  ORDER_UPDATED: "Order updated successfully!",
  PRODUCT_ADDED: "Product added successfully!",
  PRODUCT_UPDATED: "Product updated successfully!",
  PROFILE_UPDATED: "Profile updated successfully!",
  PASSWORD_CHANGED: "Password changed successfully!",
  SETTINGS_SAVED: "Settings saved successfully!",
};

// Feature Flags
export const FEATURES = {
  MULTI_LANGUAGE: true,
  DARK_MODE: true,
  PUSH_NOTIFICATIONS: true,
  ANALYTICS: true,
  EXPORT_DATA: true,
  BULK_OPERATIONS: true,
  BARCODE_SCANNER: false, // Requires additional setup
  ADVANCED_REPORTING: false, // Premium feature
};

export default {
  ORDER_STATUS,
  ORDER_STATUS_COLORS,
  ORDER_STATUS_LABELS,
  CHANNELS,
  PRODUCT_CATEGORIES,
  PAYMENT_METHODS,
  CURRENCY,
  APP_CONFIG,
  API_CONFIG,
  STORAGE_KEYS,
  COLORS,
  TYPOGRAPHY,
  SCREEN_DIMENSIONS,
  ANIMATION_DURATION,
  VALIDATION,
  DATE_FORMATS,
  PAGINATION,
  FILE_UPLOAD,
  NOTIFICATION_TYPES,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
  FEATURES,
};

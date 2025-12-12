/**
 * Application Constants
 * Centralized configuration for the entire application
 */

// API Configuration
export const API_BASE_URL = "https://fakestoreapi.com";

export const API_ENDPOINTS = {
  PRODUCTS: "/products",
  CATEGORIES: "/products/categories",
};

// Authentication Configuration
export const AUTH_CONFIG = {
  STORAGE_KEY: "product_store_auth",
  VALID_USERNAME: "user",
  VALID_PASSWORD: "password",
};

// Pagination Configuration
export const PAGINATION = {
  ITEMS_PER_PAGE: 4,
  INFINITE_SCROLL_THRESHOLD: 100,
};

// Cache Configuration (in seconds)
export const CACHE_TIME = {
  DEFAULT: 300, // 5 minutes
  PRODUCTS: 300,
};

// UI Configuration
export const UI = {
  TOAST_DURATION: 4000,
  DEBOUNCE_DELAY: 300,
  ANIMATION_DURATION: 300,
};

// Product Categories
export const CATEGORIES = [
  "electronics",
  "jewelery",
  "men's clothing",
  "women's clothing",
];

// Route Paths
export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  PRODUCTS: "/products",
};

// Error Messages
export const ERRORS = {
  GENERIC: "Something went wrong. Please try again.",
  NETWORK: "Network error. Please check your connection.",
  UNAUTHORIZED: "Please log in to continue.",
  NOT_FOUND: "The requested resource was not found.",
  FETCH_PRODUCTS: "Failed to load products.",
  UPDATE_PRODUCT: "Failed to update product.",
  DELETE_PRODUCT: "Failed to delete product.",
  INVALID_CREDENTIALS: "Invalid username or password.",
};

// Success Messages
export const SUCCESS = {
  LOGIN: "Welcome back!",
  LOGOUT: "You have been logged out.",
  PRODUCT_UPDATED: "Product updated successfully.",
  PRODUCT_DELETED: "Product deleted successfully.",
};

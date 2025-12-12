/**
 * Utility Functions
 * Reusable helper functions across the application
 */

/**
 * Format price as currency
 * @param {number} price - The price to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} Formatted price string
 */
export const formatPrice = (price, currency = "USD") => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(price);
};

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length before truncation
 * @returns {string} Truncated text
 */
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text;
  return `${text.substring(0, maxLength)}...`;
};

/**
 * Capitalize first letter of each word
 * @param {string} text - Text to capitalize
 * @returns {string} Capitalized text
 */
export const capitalizeWords = (text) => {
  if (!text) return "";
  return text
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Generate star rating display
 * @param {number} rating - Rating value (0-5)
 * @returns {object} Object with filled and empty star counts
 */
export const getStarRating = (rating) => {
  const filled = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const empty = 5 - filled - (hasHalf ? 1 : 0);
  return { filled, hasHalf, empty };
};

/**
 * Check if user is authenticated from storage
 * @param {string} storageKey - Key to check in storage
 * @returns {object|null} Auth data or null
 */
export const getStoredAuth = (storageKey) => {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

/**
 * Save auth data to storage
 * @param {string} storageKey - Key to save under
 * @param {object} data - Data to save
 */
export const setStoredAuth = (storageKey, data) => {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save auth data:", error);
  }
};

/**
 * Remove auth data from storage
 * @param {string} storageKey - Key to remove
 */
export const removeStoredAuth = (storageKey) => {
  try {
    localStorage.removeItem(storageKey);
  } catch (error) {
    console.error("Failed to remove auth data:", error);
  }
};

/**
 * Class name utility for conditional classes
 * @param  {...any} classes - Classes to join
 * @returns {string} Joined class string
 */
export const cn = (...classes) => {
  return classes.filter(Boolean).join(" ");
};

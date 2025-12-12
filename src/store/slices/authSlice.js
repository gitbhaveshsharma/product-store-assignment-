import { createSlice } from "@reduxjs/toolkit";
import { AUTH_CONFIG } from "../../constants";
import { getStoredAuth, setStoredAuth, removeStoredAuth } from "../../utils";

// Check for existing auth in session storage
const storedAuth = getStoredAuth(AUTH_CONFIG.STORAGE_KEY);

const initialState = {
  isAuthenticated: storedAuth?.isAuthenticated || false,
  user: storedAuth?.user || null,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const { username, password } = action.payload;

      // Validate credentials
      if (
        username === AUTH_CONFIG.VALID_USERNAME &&
        password === AUTH_CONFIG.VALID_PASSWORD
      ) {
        state.isAuthenticated = true;
        state.user = { username };
        state.error = null;

        // Persist to local storage
        setStoredAuth(AUTH_CONFIG.STORAGE_KEY, {
          isAuthenticated: true,
          user: { username },
        });
      } else {
        state.error = "Invalid username or password";
      }
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.error = null;

      // Remove from local storage
      removeStoredAuth(AUTH_CONFIG.STORAGE_KEY);
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { login, logout, clearError } = authSlice.actions;

// Selectors
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectUser = (state) => state.auth.user;
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;

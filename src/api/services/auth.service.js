// src/api/services/auth.service.js
import apiClient from "../axios.config";

const authService = {
  // Player Registration
  registerPlayer: async (data) => {
    const response = await apiClient.post("/auth/register/player", data);
    return response.data;
  },

  // Organizer Registration
  registerOrganizer: async (data) => {
    const response = await apiClient.post("/auth/register/organizer", data);
    return response.data;
  },

  // Login
  login: async (credentials) => {
    const response = await apiClient.post("/auth/login", credentials);
    // console.log("Login response data:", response.data);
    return response.data;
  },

  // Google OAuth Login
  googleLogin: async (token, userType = "player") => {
    const response = await apiClient.post("/auth/google", { token, userType });
    return response.data;
  },

  // Get Current User
  getCurrentUser: async () => {
    const response = await apiClient.get("/auth/me");
    return response.data;
  },

  // Verify Email
  verifyEmail: async (token) => {
    const response = await apiClient.post("/auth/verify-email", { token });
    return response.data;
  },

  // Resend Verification Email
  resendVerification: async (email) => {
    const response = await apiClient.post("/auth/resend-verification", {
      email,
    });
    return response.data;
  },

  // Forgot Password
  forgotPassword: async (email) => {
    const response = await apiClient.post("/auth/forgot-password", { email });
    return response.data;
  },

  // Reset Password
  resetPassword: async (token, password) => {
    const response = await apiClient.post("/auth/reset-password", {
      token,
      password,
    });
    return response.data;
  },

  // Change Password
  changePassword: async (currentPassword, newPassword, confirmPassword) => {
    const response = await apiClient.post("/auth/change-password", {
      currentPassword,
      newPassword,
      confirmPassword,
    });
    return response.data;
  },

  // Refresh Token
  refreshToken: async (refreshToken) => {
    const response = await apiClient.post("/auth/refresh-token", {
      refreshToken,
    });
    return response.data;
  },

  // Logout
  logout: async () => {
    const response = await apiClient.post("/auth/logout");
    return response.data;
  },
};

export default authService;

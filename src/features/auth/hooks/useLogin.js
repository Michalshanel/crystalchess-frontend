// src/features/auth/hooks/useLogin.js
import { useMutation } from "@tanstack/react-query";
import { message } from "antd";
import { useNavigate } from "react-router-dom";
import authService from "../../../api/services/auth.service";
import useAuthStore from "../../../store/authStore";

const useLogin = (redirectTo = "/") => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: authService.login,
    onSuccess: ({ user, tokens }) => {
      login(user, tokens.accessToken, tokens.refreshToken);
      message.success("Login successful!");

      // If there's a specific redirect path (e.g., from event registration), use it
      // Otherwise, redirect to home page
      if (redirectTo && redirectTo !== "/") {
        navigate(redirectTo);
      } else {
        // Default: go to home page for all user types
        navigate("/");
      }
    },
    onError: (error) => {
      const errorMessage = error.response?.data?.message || "Login failed";
      message.error(errorMessage);
    },
  });
};

export default useLogin;

// src/features/auth/hooks/useGoogleAuth.js
import { useMutation } from "@tanstack/react-query";
import { message } from "antd";
import { useNavigate } from "react-router-dom";
import authService from "../../../api/services/auth.service";
import useAuthStore from "../../../store/authStore";

const useGoogleAuth = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: authService.googleLogin,
    onSuccess: (response) => {
      const { user, token, refreshToken } = response;

      // Store auth data in Zustand store
      login(user, token, refreshToken);

      message.success("Google login successful!");

      // Redirect based on user type
      switch (user.userType) {
        case "ADMIN":
          navigate("/admin/dashboard");
          break;
        case "ORGANIZER":
          navigate("/organizer/dashboard");
          break;
        case "PLAYER":
        default:
          navigate("/player/dashboard");
          break;
      }
    },
    onError: (error) => {
      const errorMessage =
        error.response?.data?.message ||
        "Google login failed. Please try again.";
      message.error(errorMessage);
    },
  });
};

export default useGoogleAuth;

// src/features/auth/hooks/useRegister.js
import { useMutation } from "@tanstack/react-query";
import { message } from "antd";
import authService from "../../../api/services/auth.service";

const useRegister = () => {
  return useMutation({
    mutationFn: async (data) => {
      const { userType, ...registerData } = data;

      // Call appropriate registration endpoint based on user type
      if (userType === "organizer") {
        return authService.registerOrganizer(registerData);
      } else {
        return authService.registerPlayer(registerData);
      }
    },
    onSuccess: (response, variables) => {
      const { userType } = variables;

      if (userType === "organizer") {
        message.success(
          "Registration successful! Your account is pending approval. You will receive an email once approved."
        );
      } else {
        message.success(
          "Registration successful! Please check your email to verify your account."
        );
      }
    },
    onError: (error) => {
      const errorMessage =
        error.response?.data?.message ||
        "Registration failed. Please try again.";
      message.error(errorMessage);
    },
  });
};

export default useRegister;

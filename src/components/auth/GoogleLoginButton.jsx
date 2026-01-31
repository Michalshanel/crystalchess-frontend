// src/components/auth/GoogleLoginButton.jsx
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import { message } from "antd";
import authService from "../../api/services/auth.service";
import useAuthStore from "../../store/authStore";

const GoogleLoginButton = ({ userType = "player", redirectTo = "/" }) => {
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const response = await authService.googleLogin(
        credentialResponse.credential,
        userType
      );

      // Store auth data
      login(
        response.user,
        response.token,
        response.refreshToken
      );

      // Check if new organizer (needs approval)
      if (response.isNewUser && response.user.userType === "ORGANIZER") {
        message.success("Account created! Please wait for admin approval to access organizer features.");
      } else {
        message.success("Login successful!");
      }

      // If there's a specific redirect path, use it; otherwise go to home
      if (redirectTo && redirectTo !== "/") {
        navigate(redirectTo);
      } else {
        navigate("/");
      }
    } catch (error) {
      message.error(error.response?.data?.message || "Google login failed");
    }
  };

  const handleGoogleError = () => {
    message.error("Google login failed. Please try again.");
  };

  return (
    <GoogleLogin
      onSuccess={handleGoogleSuccess}
      onError={handleGoogleError}
      useOneTap={userType === "player"}
      theme="outline"
      size="large"
      text="continue_with"
      shape="rectangular"
      width="100%"
    />
  );
};

export default GoogleLoginButton;

// src/features/auth/pages/VerifyEmailPage.jsx
import { Card, Result, Button, Spin } from "antd";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useMutation } from "@tanstack/react-query";
import authService from "../../../api/services/auth.service";

const VerifyEmailPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [verificationStatus, setVerificationStatus] = useState("verifying");

  const { mutate: verifyEmail } = useMutation({
    mutationFn: authService.verifyEmail,
    onSuccess: () => {
      setVerificationStatus("success");
      setTimeout(() => navigate("/login"), 3000);
    },
    onError: () => {
      setVerificationStatus("error");
    },
  });

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    }
  }, [token, verifyEmail]);

  const renderContent = () => {
    switch (verificationStatus) {
      case "verifying":
        return (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <Spin size="large" />
            <p style={{ marginTop: 16, fontSize: 16 }}>
              Verifying your email...
            </p>
          </div>
        );

      case "success":
        return (
          <Result
            status="success"
            title="Email Verified Successfully!"
            subTitle="Your email has been verified. Redirecting to login page..."
            extra={[
              <Link to="/login" key="login">
                <Button type="primary">Go to Login</Button>
              </Link>,
            ]}
          />
        );

      case "error":
        return (
          <Result
            status="error"
            title="Verification Failed"
            subTitle="The verification link is invalid or has expired. Please request a new verification email."
            extra={[
              <Link to="/login" key="login">
                <Button type="primary">Go to Login</Button>
              </Link>,
            ]}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "20px",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: 500,
          boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
        }}
      >
        {renderContent()}
      </Card>
    </div>
  );
};

export default VerifyEmailPage;

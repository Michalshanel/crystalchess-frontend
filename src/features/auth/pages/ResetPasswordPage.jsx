// src/features/auth/pages/ResetPasswordPage.jsx
import { Form, Input, Button, Card, Typography, Result } from "antd";
import { LockOutlined } from "@ant-design/icons";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { message } from "antd";
import authService from "../../../api/services/auth.service";

const { Title, Text } = Typography;

const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [resetSuccess, setResetSuccess] = useState(false);
  const [form] = Form.useForm();

  const { mutate: resetPassword, isPending } = useMutation({
    mutationFn: ({ token, password }) =>
      authService.resetPassword(token, password),
    onSuccess: () => {
      setResetSuccess(true);
      message.success("Password reset successful!");
      setTimeout(() => navigate("/login"), 3000);
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to reset password"
      );
    },
  });

  const onFinish = (values) => {
    resetPassword({ token, password: values.password });
  };

  if (resetSuccess) {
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
          <Result
            status="success"
            title="Password Reset Successful"
            subTitle="Your password has been reset successfully. Redirecting to login..."
            extra={[
              <Link to="/login" key="login">
                <Button type="primary">Go to Login</Button>
              </Link>,
            ]}
          />
        </Card>
      </div>
    );
  }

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
          maxWidth: 450,
          boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <Title level={2} style={{ margin: 0 }}>
            Reset Password
          </Title>
          <Text type="secondary">Enter your new password</Text>
        </div>

        <Form
          form={form}
          name="reset-password"
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="password"
            rules={[
              { required: true, message: "Please input your new password!" },
              { min: 6, message: "Password must be at least 6 characters!" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="New Password"
            />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Please confirm your password!" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Passwords do not match!"));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Confirm New Password"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={isPending} block>
              Reset Password
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: "center", marginTop: 24 }}>
          <Link to="/login">
            <Button type="link">Back to Login</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default ResetPasswordPage;

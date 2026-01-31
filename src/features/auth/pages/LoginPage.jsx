/* eslint-disable react/no-unescaped-entities */
// src/features/auth/pages/LoginPage.jsx
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  Divider,
  Space,
  Checkbox,
} from "antd";
import { MailOutlined, LockOutlined, LoginOutlined } from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import GoogleLoginButton from "../../../components/auth/GoogleLoginButton";
import useLogin from "../hooks/useLogin";

const { Title, Text } = Typography;

const LoginPage = () => {
  const location = useLocation();
  const redirectTo = location.state?.from || "/";
  const { mutate: login, isPending } = useLogin(redirectTo);
  const [form] = Form.useForm();

  const onFinish = (values) => {
    // useLogin hook now handles the navigation based on user role
    login(values);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        padding: "20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(45deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.15) 50%, rgba(236, 72, 153, 0.1) 100%)",
        }}
      />
      {/* Floating shapes */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "10%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <Card
        style={{
          width: "100%",
          maxWidth: 460,
          boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
          borderRadius: 24,
          border: "1px solid rgba(255, 255, 255, 0.1)",
          background: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(20px)",
          position: "relative",
          zIndex: 1,
        }}
        styles={{ body: { padding: "40px 36px" } }}
      >
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          {/* Logo/Icon */}
          <div
            style={{
              width: 72,
              height: 72,
              margin: "0 auto 20px",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              borderRadius: 18,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              boxShadow: "0 12px 24px rgba(99, 102, 241, 0.3)",
            }}
          >
            ♔
          </div>
          <Title level={2} style={{ margin: 0, color: "#0f172a", fontWeight: 700 }}>
            Welcome Back
          </Title>
          <Text style={{ color: "#64748b", fontSize: 15 }}>Sign in to your CrystalChess account</Text>
        </div>

        <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
          <GoogleLoginButton redirectTo={redirectTo} />
        </GoogleOAuthProvider>

        <Divider style={{ color: "#94a3b8", fontSize: 13 }}>Or continue with email</Divider>

        <Form
          form={form}
          name="login"
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="email"
            rules={[
              { required: true, message: "Please input your email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input
              prefix={<MailOutlined style={{ color: "#94a3b8", fontSize: 16, marginRight: 8 }} />}
              placeholder="Email Address"
              style={{
                borderRadius: 12,
                height: 50,
                borderColor: "#e2e8f0",
                paddingLeft: 16,
              }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: "#94a3b8", fontSize: 16, marginRight: 8 }} />}
              placeholder="Password"
              style={{
                borderRadius: 12,
                height: 50,
                borderColor: "#e2e8f0",
                paddingLeft: 16,
              }}
            />
          </Form.Item>

          <Form.Item>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox style={{ color: "#64748b" }}>Remember me</Checkbox>
              </Form.Item>
              <Link to="/forgot-password">
                <Text style={{ color: "#6366f1", fontWeight: 500 }}>Forgot password?</Text>
              </Link>
            </div>
          </Form.Item>

          <Form.Item style={{ marginBottom: 0 }}>
            <Button
              type="primary"
              htmlType="submit"
              icon={<LoginOutlined />}
              loading={isPending}
              block
              style={{
                height: 52,
                borderRadius: 12,
                fontWeight: 600,
                fontSize: 16,
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                border: "none",
                boxShadow: "0 8px 20px rgba(99, 102, 241, 0.35)",
              }}
            >
              Sign In
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: "center", marginTop: 28 }}>
          <Text style={{ color: "#64748b" }}>
            Don't have an account?{" "}
            <Link to="/register">
              <Text strong style={{ color: "#6366f1" }}>
                Sign up now
              </Text>
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default LoginPage;

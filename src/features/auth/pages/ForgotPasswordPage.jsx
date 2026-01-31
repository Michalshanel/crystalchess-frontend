/* eslint-disable react/no-unescaped-entities */
// src/features/auth/pages/ForgotPasswordPage.jsx
import { Form, Input, Button, Card, Typography, Result } from "antd";
import { MailOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { message } from "antd";
import authService from "../../../api/services/auth.service";

const { Title, Text } = Typography;

const ForgotPasswordPage = () => {
  const [emailSent, setEmailSent] = useState(false);
  const [form] = Form.useForm();

  const { mutate: forgotPassword, isPending } = useMutation({
    mutationFn: authService.forgotPassword,
    onSuccess: () => {
      setEmailSent(true);
      message.success("Password reset link sent to your email!");
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to send reset link"
      );
    },
  });

  const onFinish = (values) => {
    forgotPassword(values.email);
  };

  if (emailSent) {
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
            title="Check Your Email"
            subTitle="We've sent a password reset link to your email address. Please check your inbox and follow the instructions."
            extra={[
              <Link to="/login" key="login">
                <Button type="primary" icon={<ArrowLeftOutlined />}>
                  Back to Login
                </Button>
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
            Forgot Password?
          </Title>
          <Text type="secondary">
            Enter your email and we'll send you a reset link
          </Text>
        </div>

        <Form
          form={form}
          name="forgot-password"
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
            <Input prefix={<MailOutlined />} placeholder="Email Address" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={isPending} block>
              Send Reset Link
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: "center", marginTop: 24 }}>
          <Link to="/login">
            <Button type="link" icon={<ArrowLeftOutlined />}>
              Back to Login
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default ForgotPasswordPage;

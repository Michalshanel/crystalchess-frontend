// src/features/auth/pages/RegisterPage.jsx
import {
  Form,
  Input,
  Button,
  Card,
  Typography,
  Divider,
  Space,
  Tabs,
  Select,
} from "antd";
import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  PhoneOutlined,
  TeamOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import GoogleLoginButton from "../../../components/auth/GoogleLoginButton";
import useRegister from "../hooks/useRegister";

const { Title, Text } = Typography;
const { Option } = Select;

const RegisterPage = () => {
  const navigate = useNavigate();
  const { mutate: register, isPending } = useRegister();
  const [form] = Form.useForm();

  const onFinish = (values, userType) => {
    const registrationData = { ...values, userType };
    register(registrationData, {
      onSuccess: () => {
        navigate("/login");
      },
    });
  };

  const inputStyle = {
    borderRadius: 12,
    height: 50,
    borderColor: "#e2e8f0",
    paddingLeft: 16,
  };

  const iconStyle = {
    color: "#94a3b8",
    fontSize: 16,
    marginRight: 8,
  };

  const PlayerForm = () => (
    <>
      <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
        <GoogleLoginButton userType="player" />
      </GoogleOAuthProvider>

      <Divider style={{ color: "#94a3b8", fontSize: 13 }}>Or register with email</Divider>

      <Form
        form={form}
        name="player-register"
        onFinish={(values) => onFinish(values, "player")}
        layout="vertical"
        size="large"
      >
        <Form.Item
          name="fullName"
          rules={[{ required: true, message: "Please input your name!" }]}
        >
          <Input
            prefix={<UserOutlined style={iconStyle} />}
            placeholder="Full Name"
            style={inputStyle}
          />
        </Form.Item>

        <Form.Item
          name="email"
          rules={[
            { required: true, message: "Please input your email!" },
            { type: "email", message: "Please enter a valid email!" },
          ]}
        >
          <Input
            prefix={<MailOutlined style={iconStyle} />}
            placeholder="Email Address"
            style={inputStyle}
          />
        </Form.Item>

        <Form.Item
          name="phone"
          rules={[{ required: true, message: "Please input your phone number!" }]}
        >
          <Input
            prefix={<PhoneOutlined style={iconStyle} />}
            placeholder="Phone Number"
            style={inputStyle}
          />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[
            { required: true, message: "Please input your password!" },
            { min: 6, message: "Password must be at least 6 characters!" },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined style={iconStyle} />}
            placeholder="Password"
            style={inputStyle}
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
            prefix={<LockOutlined style={iconStyle} />}
            placeholder="Confirm Password"
            style={inputStyle}
          />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0 }}>
          <Button
            type="primary"
            htmlType="submit"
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
            Create Player Account
          </Button>
        </Form.Item>
      </Form>
    </>
  );

  const OrganizerForm = () => (
    <>
      <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
        <GoogleLoginButton userType="organizer" />
      </GoogleOAuthProvider>

      <Divider style={{ color: "#94a3b8", fontSize: 13 }}>Or register with email</Divider>

      <div style={{
        background: "rgba(245, 158, 11, 0.1)",
        border: "1px solid rgba(245, 158, 11, 0.3)",
        borderRadius: 12,
        padding: "14px 18px",
        marginBottom: 20,
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}>
        <TrophyOutlined style={{ color: "#f59e0b", fontSize: 18 }} />
        <Text style={{ color: "#92400e", fontSize: 13 }}>
          Organizer accounts require admin approval before you can create events.
        </Text>
      </div>

      <Form
        form={form}
        name="organizer-register"
        onFinish={(values) => onFinish(values, "organizer")}
        layout="vertical"
        size="large"
      >
        <Form.Item
          name="fullName"
          rules={[{ required: true, message: "Please input your name!" }]}
        >
          <Input
            prefix={<UserOutlined style={iconStyle} />}
            placeholder="Full Name"
            style={inputStyle}
          />
        </Form.Item>

        <Form.Item
          name="email"
          rules={[
            { required: true, message: "Please input your email!" },
            { type: "email", message: "Please enter a valid email!" },
          ]}
        >
          <Input
            prefix={<MailOutlined style={iconStyle} />}
            placeholder="Email Address"
            style={inputStyle}
          />
        </Form.Item>

        <Form.Item
          name="phone"
          rules={[{ required: true, message: "Please input your phone number!" }]}
        >
          <Input
            prefix={<PhoneOutlined style={iconStyle} />}
            placeholder="Phone Number"
            style={inputStyle}
          />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[
            { required: true, message: "Please input your password!" },
            { min: 6, message: "Password must be at least 6 characters!" },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined style={iconStyle} />}
            placeholder="Password"
            style={inputStyle}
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
            prefix={<LockOutlined style={iconStyle} />}
            placeholder="Confirm Password"
            style={inputStyle}
          />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0 }}>
          <Button
            type="primary"
            htmlType="submit"
            loading={isPending}
            block
            style={{
              height: 52,
              borderRadius: 12,
              fontWeight: 600,
              fontSize: 16,
              background: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
              border: "none",
              boxShadow: "0 8px 20px rgba(139, 92, 246, 0.35)",
            }}
          >
            Create Organizer Account
          </Button>
        </Form.Item>
      </Form>
    </>
  );

  const tabItems = [
    {
      key: "player",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <UserOutlined /> Player
        </span>
      ),
      children: <PlayerForm />,
    },
    {
      key: "organizer",
      label: (
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <TeamOutlined /> Organizer
        </span>
      ),
      children: <OrganizerForm />,
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        padding: "40px 20px",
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
          top: "5%",
          right: "15%",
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
          bottom: "5%",
          left: "10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(236, 72, 153, 0.2) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />

      <Card
        style={{
          width: "100%",
          maxWidth: 520,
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
        <div style={{ textAlign: "center", marginBottom: 32 }}>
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
            Create Account
          </Title>
          <Text style={{ color: "#64748b", fontSize: 15 }}>Join CrystalChess Tournament Platform</Text>
        </div>

        <Tabs
          defaultActiveKey="player"
          items={tabItems}
          centered
          style={{ marginBottom: 8 }}
        />

        <div style={{ textAlign: "center", marginTop: 24 }}>
          <Text style={{ color: "#64748b" }}>
            Already have an account?{" "}
            <Link to="/login">
              <Text strong style={{ color: "#6366f1" }}>
                Sign in
              </Text>
            </Link>
          </Text>
        </div>
      </Card>
    </div>
  );
};

export default RegisterPage;

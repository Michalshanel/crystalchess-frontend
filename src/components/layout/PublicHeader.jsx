// src/components/layout/PublicHeader.jsx
import { Layout, Button, Space, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import {
  LoginOutlined,
  UserAddOutlined,
  DashboardOutlined,
} from "@ant-design/icons";
import useAuthStore from "../../store/authStore";
import { AUTH_ROUTES } from "../../routes/routePaths";

const { Header: AntHeader } = Layout;
const { Title, Text } = Typography;

const PublicHeader = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  return (
    <AntHeader
      style={{
        padding: "0 48px",
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(20px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 20px rgba(0, 0, 0, 0.06)",
        borderBottom: "1px solid rgba(226, 232, 240, 0.8)",
        position: "sticky",
        top: 0,
        zIndex: 1001,
        height: 72,
        lineHeight: "normal",
      }}
    >
      {/* Logo and Brand */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          cursor: "pointer",
        }}
        onClick={() => navigate("/")}
      >
        <div
          style={{
            width: 44,
            height: 44,
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
            flexShrink: 0,
          }}
        >
          ♔
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Title
            level={4}
            style={{
              margin: 0,
              lineHeight: 1.2,
              background: "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 700,
              letterSpacing: "-0.5px",
            }}
          >
            CrystalChess
          </Title>
          <Text style={{ fontSize: 11, color: "#64748b", lineHeight: 1, display: "block" }}>
            Tournament Platform
          </Text>
        </div>
      </div>

      {/* Auth Buttons (only show if not authenticated) */}
      {!isAuthenticated && (
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Button
            type="text"
            icon={<LoginOutlined />}
            onClick={() => navigate(AUTH_ROUTES.LOGIN)}
            style={{
              borderRadius: 10,
              fontWeight: 600,
              color: "#64748b",
              height: 44,
              paddingInline: 20,
              display: "flex",
              alignItems: "center",
            }}
          >
            Login
          </Button>
          <Button
            type="primary"
            icon={<UserAddOutlined />}
            onClick={() => navigate(AUTH_ROUTES.REGISTER)}
            style={{
              borderRadius: 10,
              fontWeight: 600,
              height: 44,
              paddingInline: 24,
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              border: "none",
              boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
              display: "flex",
              alignItems: "center",
            }}
          >
            Sign Up
          </Button>
        </div>
      )}

      {/* If authenticated, show dashboard button */}
      {isAuthenticated && (
        <Button
          type="primary"
          icon={<DashboardOutlined />}
          onClick={() => {
            const role = useAuthStore.getState().getUserRole();
            if (role === "ADMIN") navigate("/admin/dashboard");
            else if (role === "ORGANIZER") navigate("/organizer/dashboard");
            else navigate("/player/dashboard");
          }}
          style={{
            borderRadius: 10,
            fontWeight: 600,
            height: 44,
            paddingInline: 24,
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            border: "none",
            boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
            display: "flex",
            alignItems: "center",
          }}
        >
          Go to Dashboard
        </Button>
      )}
    </AntHeader>
  );
};

export default PublicHeader;

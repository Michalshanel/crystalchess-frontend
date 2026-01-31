// src/components/layout/Header.jsx
import { Layout, Button, Avatar, Dropdown, Space, Typography } from "antd";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";
import NotificationBell from "../notifications/NotificationBell";

const { Header: AntHeader } = Layout;
const { Text } = Typography;

const Header = ({ collapsed, setCollapsed }) => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const userMenuItems = [
    {
      key: "profile",
      icon: <UserOutlined style={{ color: "#6366f1" }} />,
      label: "My Profile",
      onClick: () => navigate("/player/profile"),
    },
    {
      key: "settings",
      icon: <SettingOutlined style={{ color: "#6366f1" }} />,
      label: "Settings",
      onClick: () => navigate("/player/profile"),
    },
    {
      type: "divider",
    },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: "Logout",
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <AntHeader
      style={{
        padding: "0 24px",
        background: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
        borderBottom: "1px solid #e2e8f0",
        position: "sticky",
        top: 0,
        zIndex: 100,
        height: 64,
        lineHeight: "normal",
      }}
    >
      <Button
        type="text"
        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
        onClick={() => setCollapsed(!collapsed)}
        style={{
          fontSize: "18px",
          width: 48,
          height: 48,
          borderRadius: 12,
          color: "#64748b",
          transition: "all 0.3s ease",
        }}
      />

      <Space size="large">
        <NotificationBell />

        <Dropdown
          menu={{ items: userMenuItems }}
          placement="bottomRight"
          arrow
          trigger={["click"]}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              cursor: "pointer",
              padding: "8px 16px",
              borderRadius: 12,
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#6366f1";
              e.currentTarget.style.background = "rgba(99, 102, 241, 0.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "#e2e8f0";
              e.currentTarget.style.background = "#f8fafc";
            }}
          >
            <Avatar
              src={user?.profilePicture}
              icon={!user?.profilePicture && <UserOutlined />}
              style={{
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                boxShadow: "0 4px 12px rgba(99, 102, 241, 0.3)",
              }}
            />
            <div style={{ textAlign: "left" }}>
              <Text strong style={{ display: "block", fontSize: "14px", color: "#0f172a" }}>
                {user?.fullName}
              </Text>
              <Text style={{ fontSize: "12px", color: "#64748b" }}>
                {user?.userType?.charAt(0).toUpperCase() + user?.userType?.slice(1)}
              </Text>
            </div>
          </div>
        </Dropdown>
      </Space>
    </AntHeader>
  );
};

export default Header;

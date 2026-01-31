// src/components/layout/Sidebar.jsx
import { Layout, Menu, Typography } from "antd";
import { useNavigate, useLocation } from "react-router-dom";
import {
  DashboardOutlined,
  UserOutlined,
  CalendarOutlined,
  ShoppingCartOutlined,
  TeamOutlined,
  SettingOutlined,
  FileTextOutlined,
  BellOutlined,
  SafetyOutlined,
  BarChartOutlined,
  PlusCircleOutlined,
  EditOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import useAuthStore from "../../store/authStore";

const { Sider } = Layout;
const { Text } = Typography;

const Sidebar = ({ collapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthStore();

  // Player Menu Items
  const playerMenuItems = [
    {
      key: "/",
      icon: <HomeOutlined />,
      label: "Home",
    },
    {
      key: "/player/dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "/player/profile",
      icon: <UserOutlined />,
      label: "My Profile",
    },
    {
      key: "/player/participants",
      icon: <TeamOutlined />,
      label: "Participants",
    },
    {
      key: "/player/bookings",
      icon: <ShoppingCartOutlined />,
      label: "My Bookings",
    },
    {
      key: "/events",
      icon: <CalendarOutlined />,
      label: "Browse Events",
    },
  ];

  // Organizer Menu Items
  const organizerMenuItems = [
    {
      key: "/",
      icon: <HomeOutlined />,
      label: "Home",
    },
    {
      key: "/organizer/dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "/organizer/create-event",
      icon: <PlusCircleOutlined />,
      label: "Create Event",
    },
    {
      key: "/organizer/my-events",
      icon: <CalendarOutlined />,
      label: "My Events",
    },
    {
      key: "/organizer/edit-requests",
      icon: <EditOutlined />,
      label: "Edit Requests",
    },
    {
      key: "/player/profile",
      icon: <UserOutlined />,
      label: "My Profile",
    },
  ];

  // Admin Menu Items
  const adminMenuItems = [
    {
      key: "/admin/dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "management",
      icon: <SettingOutlined />,
      label: "Management",
      children: [
        {
          key: "/admin/users",
          icon: <UserOutlined />,
          label: "Users",
        },
        {
          key: "/admin/events",
          icon: <CalendarOutlined />,
          label: "Events",
        },
        {
          key: "/admin/bookings",
          icon: <ShoppingCartOutlined />,
          label: "Bookings",
        },
        {
          key: "/admin/enrollments",
          icon: <FileTextOutlined />,
          label: "Enrollments",
        },
      ],
    },
    {
      key: "content",
      icon: <BellOutlined />,
      label: "Content",
      children: [
        {
          key: "/admin/flash-news",
          icon: <BellOutlined />,
          label: "Flash News",
        },
        {
          key: "/admin/email-templates",
          icon: <FileTextOutlined />,
          label: "Email Templates",
        },
      ],
    },
    {
      key: "/admin/edit-requests",
      icon: <EditOutlined />,
      label: "Edit Requests",
    },
    {
      key: "/admin/permissions",
      icon: <SafetyOutlined />,
      label: "Permissions",
    },
    {
      key: "/admin/audit-logs",
      icon: <BarChartOutlined />,
      label: "Audit Logs",
    },
    {
      key: "/admin/settings",
      icon: <SettingOutlined />,
      label: "System Settings",
    },
  ];

  // Get menu items based on user role
  const getMenuItems = () => {
    switch (user?.userType) {
      case "ADMIN":
        return adminMenuItems;
      case "ORGANIZER":
        return organizerMenuItems;
      case "PLAYER":
        return playerMenuItems;
      default:
        return playerMenuItems;
    }
  };

  const handleMenuClick = ({ key }) => {
    navigate(key);
  };

  return (
    <Sider
      trigger={null}
      collapsible
      collapsed={collapsed}
      width={260}
      style={{
        overflow: "auto",
        height: "100vh",
        position: "sticky",
        left: 0,
        top: 0,
        bottom: 0,
        background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
        borderRight: "1px solid rgba(255, 255, 255, 0.05)",
      }}
    >
      {/* Logo Section */}
      <div
        onClick={() => navigate("/")}
        style={{
          height: 72,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          padding: collapsed ? 0 : "0 24px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          transition: "all 0.3s ease",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 22,
            boxShadow: "0 4px 12px rgba(99, 102, 241, 0.4)",
            flexShrink: 0,
          }}
        >
          ♔
        </div>
        {!collapsed && (
          <div style={{ marginLeft: 12 }}>
            <Text
              style={{
                color: "#fff",
                fontSize: 18,
                fontWeight: 700,
                display: "block",
                lineHeight: 1.2,
              }}
            >
              CrystalChess
            </Text>
            <Text style={{ color: "#64748b", fontSize: 11 }}>
              Tournament Platform
            </Text>
          </div>
        )}
      </div>

      {/* Menu */}
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={getMenuItems()}
        onClick={handleMenuClick}
        style={{
          background: "transparent",
          borderRight: "none",
          padding: "12px 8px",
        }}
      />

      {/* Footer */}
      {!collapsed && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: "16px 24px",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          <Text style={{ color: "#64748b", fontSize: 11 }}>
            © 2024 CrystalChess
          </Text>
        </div>
      )}
    </Sider>
  );
};

export default Sidebar;

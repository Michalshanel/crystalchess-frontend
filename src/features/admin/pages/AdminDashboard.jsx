// src/features/admin/pages/AdminDashboard.jsx
import { Row, Col, Card, Statistic, Badge, List, Button, Tag, Skeleton } from "antd";
import {
  UserOutlined,
  CalendarOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  TeamOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import useAdminStats from "../hooks/useAdminStats";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const {
    stats,
    isLoading,
    totalRevenue,
    platformFees,
    totalUsers,
    totalEvents,
    totalBookings,
    totalParticipants,
    pendingOrganizers,
    pendingEditRequests,
    userStats,
    eventStats,
    bookingStats,
    hasPendingActions,
  } = useAdminStats();

  // Main Stats Cards
  const mainStats = [
    {
      title: "Total Users",
      value: totalUsers,
      icon: <UserOutlined />,
      color: "#1890ff",
      bgColor: "#e6f7ff",
      onClick: () => navigate("/admin/users"),
    },
    {
      title: "Total Events",
      value: totalEvents,
      icon: <CalendarOutlined />,
      color: "#52c41a",
      bgColor: "#f6ffed",
      onClick: () => navigate("/admin/events"),
    },
    {
      title: "Total Bookings",
      value: totalBookings,
      icon: <ShoppingCartOutlined />,
      color: "#faad14",
      bgColor: "#fffbe6",
      onClick: () => navigate("/admin/bookings"),
    },
    {
      title: "Total Revenue",
      value: totalRevenue,
      prefix: "₹",
      icon: <DollarOutlined />,
      color: "#722ed1",
      bgColor: "#f9f0ff",
    },
  ];

  // Pending Actions
  const pendingActions = [
    {
      title: "Pending Organizer Approvals",
      count: pendingOrganizers,
      icon: <UserOutlined />,
      color: "orange",
      path: "/admin/users?organizerApproved=false&userType=ORGANIZER",
    },
    {
      title: "Pending Edit Requests",
      count: pendingEditRequests,
      icon: <ExclamationCircleOutlined />,
      color: "red",
      path: "/admin/edit-requests",
    },
  ];

  if (isLoading) {
    return (
      <>
        <PageHeader title="Admin Dashboard" subtitle="Complete overview of the platform" />
        <Row gutter={[16, 16]}>
          {[1, 2, 3, 4].map((i) => (
            <Col xs={24} sm={12} lg={6} key={i}>
              <Card>
                <Skeleton active paragraph={{ rows: 1 }} />
              </Card>
            </Col>
          ))}
        </Row>
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Admin Dashboard"
        subtitle="Complete overview of the platform"
      />

      {/* Pending Actions Alert */}
      {hasPendingActions && (
        <Card
          style={{ marginBottom: 16, borderLeft: "4px solid #faad14" }}
          bodyStyle={{ padding: "12px 24px" }}
        >
          <Row align="middle" justify="space-between">
            <Col>
              <Badge status="warning" />
              <span style={{ marginLeft: 8, fontWeight: 500 }}>
                You have pending actions that require attention
              </span>
            </Col>
            <Col>
              {pendingOrganizers > 0 && (
                <Tag color="orange" style={{ marginRight: 8 }}>
                  {pendingOrganizers} Organizer Approval{pendingOrganizers > 1 ? "s" : ""}
                </Tag>
              )}
              {pendingEditRequests > 0 && (
                <Tag color="red">
                  {pendingEditRequests} Edit Request{pendingEditRequests > 1 ? "s" : ""}
                </Tag>
              )}
            </Col>
          </Row>
        </Card>
      )}

      {/* Main Stats */}
      <Row gutter={[16, 16]}>
        {mainStats.map((stat, index) => (
          <Col xs={24} sm={12} lg={6} key={index}>
            <Card
              hoverable={!!stat.onClick}
              onClick={stat.onClick}
              style={{
                background: stat.bgColor,
                borderRadius: 8,
                cursor: stat.onClick ? "pointer" : "default",
              }}
            >
              <Statistic
                title={
                  <span style={{ color: "rgba(0,0,0,0.65)", fontSize: 14 }}>
                    {stat.title}
                  </span>
                }
                value={stat.value}
                prefix={stat.prefix || stat.icon}
                valueStyle={{
                  fontSize: 28,
                  fontWeight: "bold",
                  color: stat.color,
                }}
              />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Secondary Stats Row */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        {/* Users Breakdown */}
        <Col xs={24} md={8}>
          <Card title="Users Overview" size="small">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><UserOutlined /> Players</span>
                <strong>{userStats.players}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><TeamOutlined /> Organizers</span>
                <strong>{userStats.organizers}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><ClockCircleOutlined /> Pending Approval</span>
                <Tag color={userStats.pendingOrganizers > 0 ? "orange" : "default"}>
                  {userStats.pendingOrganizers}
                </Tag>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><CheckCircleOutlined /> New This Week</span>
                <Tag color="blue">{userStats.recentUsers}</Tag>
              </div>
            </div>
            <Button
              type="link"
              style={{ padding: 0, marginTop: 12 }}
              onClick={() => navigate("/admin/users")}
            >
              View All Users <ArrowRightOutlined />
            </Button>
          </Card>
        </Col>

        {/* Events Breakdown */}
        <Col xs={24} md={8}>
          <Card title="Events Overview" size="small">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><ClockCircleOutlined /> Upcoming</span>
                <Tag color="blue">{eventStats.upcoming}</Tag>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><CheckCircleOutlined /> Completed</span>
                <Tag color="green">{eventStats.completed}</Tag>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span>⭐ Featured</span>
                <Tag color="gold">{eventStats.featured}</Tag>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><TeamOutlined /> Total Participants</span>
                <strong>{totalParticipants}</strong>
              </div>
            </div>
            <Button
              type="link"
              style={{ padding: 0, marginTop: 12 }}
              onClick={() => navigate("/admin/events")}
            >
              View All Events <ArrowRightOutlined />
            </Button>
          </Card>
        </Col>

        {/* Bookings & Revenue */}
        <Col xs={24} md={8}>
          <Card title="Bookings & Revenue" size="small">
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><CheckCircleOutlined /> Confirmed</span>
                <Tag color="green">{bookingStats.confirmed}</Tag>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><ClockCircleOutlined /> Pending</span>
                <Tag color="orange">{bookingStats.pending}</Tag>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><CalendarOutlined /> Recent (7 days)</span>
                <Tag color="blue">{bookingStats.recent}</Tag>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><DollarOutlined /> Total Revenue</span>
                <strong style={{ color: "#52c41a" }}>₹{totalRevenue.toLocaleString()}</strong>
              </div>
            </div>
            <Button
              type="link"
              style={{ padding: 0, marginTop: 12 }}
              onClick={() => navigate("/admin/bookings")}
            >
              View All Bookings <ArrowRightOutlined />
            </Button>
          </Card>
        </Col>
      </Row>

      {/* Quick Actions */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24}>
          <Card title="Pending Actions" size="small">
            {pendingActions.filter(a => a.count > 0).length === 0 ? (
              <div style={{ textAlign: "center", padding: 20, color: "#52c41a" }}>
                <CheckCircleOutlined style={{ fontSize: 24, marginBottom: 8 }} />
                <div>All caught up! No pending actions.</div>
              </div>
            ) : (
              <List
                dataSource={pendingActions.filter(a => a.count > 0)}
                renderItem={(item) => (
                  <List.Item
                    actions={[
                      <Button
                        type="primary"
                        size="small"
                        onClick={() => navigate(item.path)}
                      >
                        Review
                      </Button>,
                    ]}
                  >
                    <List.Item.Meta
                      avatar={
                        <Badge count={item.count} showZero color={item.color}>
                          {item.icon}
                        </Badge>
                      }
                      title={item.title}
                      description={`${item.count} item${item.count > 1 ? "s" : ""} pending review`}
                    />
                  </List.Item>
                )}
              />
            )}
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default AdminDashboard;

// src/features/player/pages/PlayerDashboard.jsx
import { Row, Col, Card, Button, Typography, Space } from "antd";
import {
  PlusOutlined,
  CalendarOutlined,
  UserOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import DashboardStats from "../components/DashboardStats";
import { useQuery } from "@tanstack/react-query";
import userService from "../../../api/services/user.service";
import bookingService from "../../../api/services/booking.service";
import dayjs from "dayjs";

const { Title, Text } = Typography;

const PlayerDashboard = () => {
  const navigate = useNavigate();

  // Fetch user statistics
  const { data: stats } = useQuery({
    queryKey: ["user-statistics"],
    queryFn: () => userService.getStatistics(),
  });

  // Fetch recent bookings
  const { data: recentBookings = [] } = useQuery({
    queryKey: ["recent-bookings"],
    queryFn: () => bookingService.getBookings({ limit: 5 }),
  });

  const quickActions = [
    {
      title: "Browse Tournaments",
      description: "Find and register for upcoming chess tournaments",
      icon: <CalendarOutlined />,
      iconBg: "rgba(99, 102, 241, 0.1)",
      iconColor: "#6366f1",
      action: () => navigate("/events"),
      buttonText: "Browse",
    },
    {
      title: "Manage Participants",
      description: "Add or update participant information",
      icon: <UserOutlined />,
      iconBg: "rgba(16, 185, 129, 0.1)",
      iconColor: "#10b981",
      action: () => navigate("/player/participants"),
      buttonText: "Manage",
    },
    {
      title: "My Bookings",
      description: "View and manage your tournament registrations",
      icon: <TrophyOutlined />,
      iconBg: "rgba(245, 158, 11, 0.1)",
      iconColor: "#f59e0b",
      action: () => navigate("/player/bookings"),
      buttonText: "View All",
    },
  ];

  return (
    <>
      <PageHeader
        title="Player Dashboard"
        subtitle="Welcome back! Here's your tournament overview"
      />

      <DashboardStats stats={stats} />

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={16}>
          <Card title="Quick Actions" style={{ marginBottom: 24 }}>
            <Row gutter={[16, 16]}>
              {quickActions.map((action, index) => (
                <Col xs={24} sm={8} key={index}>
                  <Card
                    hoverable
                    style={{
                      textAlign: "center",
                      height: "100%",
                      borderRadius: 16,
                      border: "1px solid #e2e8f0",
                      transition: "all 0.3s ease",
                    }}
                    styles={{
                      body: {
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "24px 16px",
                        minHeight: 200,
                      },
                    }}
                    onClick={action.action}
                  >
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 16,
                        background: action.iconBg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 16,
                        fontSize: 28,
                        color: action.iconColor,
                      }}
                    >
                      {action.icon}
                    </div>
                    <Title level={5} style={{ margin: "0 0 8px 0", color: "#0f172a" }}>
                      {action.title}
                    </Title>
                    <Text
                      style={{
                        fontSize: 13,
                        color: "#64748b",
                        display: "block",
                        minHeight: 40,
                        lineHeight: 1.4,
                      }}
                    >
                      {action.description}
                    </Text>
                    <Button
                      type="primary"
                      size="small"
                      style={{
                        marginTop: 16,
                        borderRadius: 8,
                        background: `linear-gradient(135deg, ${action.iconColor} 0%, ${action.iconColor}dd 100%)`,
                        border: "none",
                      }}
                    >
                      {action.buttonText}
                    </Button>
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>

          <Card
            title="Recent Bookings"
            extra={
              <Button type="link" onClick={() => navigate("/player/bookings")}>
                View All
              </Button>
            }
          >
            {recentBookings.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <Text type="secondary">No bookings yet</Text>
                <div style={{ marginTop: 16 }}>
                  <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => navigate("/events")}
                  >
                    Book Your First Tournament
                  </Button>
                </div>
              </div>
            ) : (
              <Space
                direction="vertical"
                style={{ width: "100%" }}
                size="middle"
              >
                {recentBookings.map((booking) => {
                  const eventDate = booking.eventDates?.[0] || booking.event?.eventDates?.[0];
                  return (
                    <Card
                      key={booking.bookingId}
                      size="small"
                      hoverable
                      onClick={() => navigate(`/player/bookings`)}
                    >
                      <Row justify="space-between" align="middle">
                        <Col>
                          <Text strong>{booking.event?.eventName || "N/A"}</Text>
                          <br />
                          <Text type="secondary" style={{ fontSize: 12 }}>
                            {eventDate
                              ? dayjs(eventDate).format("MMM DD, YYYY")
                              : "TBD"}{" "}
                            • {booking.participants?.length || 0} participant(s)
                          </Text>
                        </Col>
                        <Col>
                          <Button type="primary" size="small">
                            View Details
                          </Button>
                        </Col>
                      </Row>
                    </Card>
                  );
                })}
              </Space>
            )}
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card title="Upcoming Tournaments" style={{ marginBottom: 24 }}>
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <CalendarOutlined
                style={{ fontSize: 48, color: "#1890ff", marginBottom: 16 }}
              />
              <Title level={4}>Discover Events</Title>
              <Text type="secondary">
                Browse upcoming chess tournaments and register now
              </Text>
              <div style={{ marginTop: 24 }}>
                <Button
                  type="primary"
                  block
                  onClick={() => navigate("/events")}
                >
                  Browse Tournaments
                </Button>
              </div>
            </div>
          </Card>

          <Card title="Need Help?">
            <Space direction="vertical" style={{ width: "100%" }}>
              <Button block onClick={() => navigate("/faq")}>
                FAQs
              </Button>
              <Button block onClick={() => navigate("/support")}>
                Contact Support
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default PlayerDashboard;

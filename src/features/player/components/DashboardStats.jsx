// src/features/player/components/DashboardStats.jsx
import { Row, Col, Card, Statistic } from "antd";
import {
  UserOutlined,
  TrophyOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

const DashboardStats = ({ stats }) => {
  // Map backend field names to display values
  const statsData = [
    {
      title: "Total Participants",
      value: stats?.participantCount || 0,
      icon: <UserOutlined style={{ fontSize: 24, color: "#1890ff" }} />,
      color: "#e6f7ff",
    },
    {
      title: "Active Bookings",
      value: stats?.confirmedBookings || 0,
      icon: <CalendarOutlined style={{ fontSize: 24, color: "#52c41a" }} />,
      color: "#f6ffed",
    },
    {
      title: "Upcoming Events",
      value: stats?.upcomingBookings || 0,
      icon: <CheckCircleOutlined style={{ fontSize: 24, color: "#faad14" }} />,
      color: "#fffbe6",
    },
    {
      title: "Total Bookings",
      value: stats?.totalBookings || 0,
      icon: <TrophyOutlined style={{ fontSize: 24, color: "#722ed1" }} />,
      color: "#f9f0ff",
    },
  ];

  return (
    <Row gutter={[16, 16]}>
      {statsData.map((stat, index) => (
        <Col xs={24} sm={12} lg={6} key={index}>
          <Card
            style={{
              background: stat.color,
              borderRadius: 8,
            }}
          >
            <Statistic
              title={stat.title}
              value={stat.value}
              prefix={stat.icon}
              valueStyle={{ fontSize: 28, fontWeight: "bold" }}
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default DashboardStats;

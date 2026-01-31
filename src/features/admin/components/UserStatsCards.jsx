// src/features/admin/components/UserStatsCards.jsx
import { Row, Col, Card, Statistic, Skeleton } from "antd";
import {
  UserOutlined,
  TrophyOutlined,
  DollarOutlined,
  CalendarOutlined,
} from "@ant-design/icons";

const UserStatsCards = ({ stats, loading }) => {
  const statsData = [
    {
      title: "Total Users",
      value: stats?.users.total || 0,
      icon: <UserOutlined style={{ fontSize: 24, color: "#1890ff" }} />,
      color: "#e6f7ff",
    },
    {
      title: "Total Events",
      value: stats?.events.total || 0,
      icon: <CalendarOutlined style={{ fontSize: 24, color: "#52c41a" }} />,
      color: "#f6ffed",
    },
    {
      title: "Total Bookings",
      value: stats?.bookings.total || 0,
      icon: <TrophyOutlined style={{ fontSize: 24, color: "#faad14" }} />,
      color: "#fffbe6",
    },
    {
      title: "Total Revenue",
      value: stats?.revenue.total || 0,
      prefix: "₹",
      icon: <DollarOutlined style={{ fontSize: 24, color: "#722ed1" }} />,
      color: "#f9f0ff",
    },
  ];

  if (loading) {
    return (
      <Row gutter={[16, 16]}>
        {[1, 2, 3, 4].map((i) => (
          <Col xs={24} sm={12} lg={6} key={i}>
            <Card>
              <Skeleton active paragraph={{ rows: 1 }} />
            </Card>
          </Col>
        ))}
      </Row>
    );
  }

  return (
    <Row gutter={[16, 16]}>
      {statsData.map((stat, index) => (
        <Col xs={24} sm={12} lg={6} key={index}>
          <Card style={{ background: stat.color, borderRadius: 8 }}>
            <Statistic
              title={stat.title}
              value={stat.value}
              prefix={stat.prefix || stat.icon}
              valueStyle={{ fontSize: 28, fontWeight: "bold" }}
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default UserStatsCards;

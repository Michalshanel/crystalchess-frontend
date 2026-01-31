// src/features/organizer/components/EventStatsCards.jsx
import { Row, Col, Card, Statistic } from "antd";
import {
  CalendarOutlined,
  TeamOutlined,
  DollarOutlined,
  TrophyOutlined,
} from "@ant-design/icons";

const EventStatsCards = ({ stats }) => {
  const statsData = [
    {
      title: "Total Events",
      value: stats?.totalEvents || 0,
      icon: <CalendarOutlined style={{ fontSize: 24, color: "#1890ff" }} />,
      color: "#e6f7ff",
    },
    {
      title: "Active Events",
      value: stats?.activeEvents || 0,
      icon: <TrophyOutlined style={{ fontSize: 24, color: "#52c41a" }} />,
      color: "#f6ffed",
    },
    {
      title: "Total Participants",
      value: stats?.totalParticipants || 0,
      icon: <TeamOutlined style={{ fontSize: 24, color: "#faad14" }} />,
      color: "#fffbe6",
    },
    {
      title: "Total Revenue",
      value: stats?.totalRevenue || 0,
      prefix: "₹",
      icon: <DollarOutlined style={{ fontSize: 24, color: "#722ed1" }} />,
      color: "#f9f0ff",
    },
  ];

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

export default EventStatsCards;

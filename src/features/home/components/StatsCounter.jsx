// src/features/home/components/StatsCounter.jsx
import { Row, Col, Statistic, Card } from "antd";
import {
  TrophyOutlined,
  UserOutlined,
  CalendarOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const StatsCounter = () => {
  // This would fetch from a public stats endpoint
  const { data: stats } = useQuery({
    queryKey: ["public-stats"],
    queryFn: async () => {
      // Placeholder - replace with actual API call
      return {
        totalEvents: 150,
        totalPlayers: 5000,
        activeEvents: 25,
        totalParticipants: 12000,
      };
    },
  });

  const statsData = [
    {
      title: "Total Tournaments",
      value: stats?.totalEvents || 0,
      icon: <TrophyOutlined style={{ fontSize: 40, color: "#1890ff" }} />,
      suffix: "+",
    },
    {
      title: "Registered Players",
      value: stats?.totalPlayers || 0,
      icon: <UserOutlined style={{ fontSize: 40, color: "#52c41a" }} />,
      suffix: "+",
    },
    {
      title: "Active Events",
      value: stats?.activeEvents || 0,
      icon: <CalendarOutlined style={{ fontSize: 40, color: "#faad14" }} />,
    },
    {
      title: "Total Participants",
      value: stats?.totalParticipants || 0,
      icon: <TeamOutlined style={{ fontSize: 40, color: "#722ed1" }} />,
      suffix: "+",
    },
  ];

  return (
    <div style={{ padding: "60px 24px", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <Row gutter={[24, 24]}>
          {statsData.map((stat, index) => (
            <Col xs={24} sm={12} md={6} key={index}>
              <Card
                hoverable
                style={{
                  textAlign: "center",
                  borderRadius: 8,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <div style={{ marginBottom: 16 }}>{stat.icon}</div>
                <Statistic
                  title={stat.title}
                  value={stat.value}
                  suffix={stat.suffix}
                  valueStyle={{ fontSize: 28, fontWeight: "bold" }}
                />
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default StatsCounter;

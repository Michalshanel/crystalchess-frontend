/* eslint-disable react/no-unescaped-entities */
// src/features/home/components/HeroSection.jsx
import { Button, Typography, Space, Row, Col } from "antd";
import { TrophyOutlined, CalendarOutlined, TeamOutlined, ThunderboltOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

const HeroSection = () => {
  const navigate = useNavigate();

  const stats = [
    { icon: <TrophyOutlined />, value: "500+", label: "Tournaments" },
    { icon: <TeamOutlined />, value: "10K+", label: "Players" },
    { icon: <ThunderboltOutlined />, value: "50+", label: "Cities" },
  ];

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: `
          linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.9) 100%),
          url('https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=1920&q=80')
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        overflow: "hidden",
      }}
    >
      {/* Animated gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(45deg, rgba(99, 102, 241, 0.1) 0%, rgba(168, 85, 247, 0.1) 50%, rgba(236, 72, 153, 0.1) 100%)",
          animation: "pulse 4s ease-in-out infinite",
        }}
      />

      {/* Floating shapes */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px", position: "relative", zIndex: 1 }}>
        <Row gutter={[48, 48]} align="middle">
          <Col xs={24} lg={14}>
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(99, 102, 241, 0.2)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(99, 102, 241, 0.3)",
                borderRadius: 50,
                padding: "8px 20px",
                marginBottom: 24,
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", animation: "pulse 2s infinite" }} />
              <Text style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 500 }}>
                India's #1 Chess Tournament Platform
              </Text>
            </div>

            {/* Main heading */}
            <Title
              level={1}
              style={{
                color: "#fff",
                fontSize: "clamp(36px, 5vw, 64px)",
                fontWeight: 800,
                lineHeight: 1.1,
                marginBottom: 24,
                background: "linear-gradient(135deg, #fff 0%, #e2e8f0 50%, #cbd5e1 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Elevate Your Chess Journey with CrystalChess
            </Title>

            {/* Subtitle */}
            <Text
              style={{
                color: "#94a3b8",
                fontSize: "clamp(16px, 2vw, 20px)",
                display: "block",
                marginBottom: 40,
                lineHeight: 1.7,
                maxWidth: 540,
              }}
            >
              Discover tournaments across India, register your players, track your progress,
              and compete with the best. Your next chess victory starts here.
            </Text>

            {/* CTA Buttons */}
            <Space size="middle" wrap>
              <Button
                type="primary"
                size="large"
                icon={<CalendarOutlined />}
                onClick={() => navigate("/events")}
                style={{
                  height: 56,
                  padding: "0 32px",
                  fontSize: 16,
                  fontWeight: 600,
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  border: "none",
                  borderRadius: 12,
                  boxShadow: "0 20px 40px rgba(99, 102, 241, 0.3)",
                }}
              >
                Explore Tournaments
              </Button>
              <Button
                size="large"
                icon={<TrophyOutlined />}
                onClick={() => navigate("/register")}
                style={{
                  height: 56,
                  padding: "0 32px",
                  fontSize: 16,
                  fontWeight: 600,
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(10px)",
                  color: "#fff",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  borderRadius: 12,
                }}
              >
                Get Started Free
              </Button>
            </Space>

            {/* Stats */}
            <div
              style={{
                display: "flex",
                gap: 40,
                marginTop: 60,
                flexWrap: "wrap",
              }}
            >
              {stats.map((stat, index) => (
                <div key={index} style={{ textAlign: "left" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <span style={{ color: "#6366f1", fontSize: 20 }}>{stat.icon}</span>
                    <Text style={{ color: "#fff", fontSize: 32, fontWeight: 700 }}>{stat.value}</Text>
                  </div>
                  <Text style={{ color: "#64748b", fontSize: 14 }}>{stat.label}</Text>
                </div>
              ))}
            </div>
          </Col>

          {/* Right side - Chess illustration/card */}
          <Col xs={24} lg={10}>
            <div
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                backdropFilter: "blur(20px)",
                borderRadius: 24,
                border: "1px solid rgba(255, 255, 255, 0.1)",
                padding: 32,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 120,
                  height: 120,
                  margin: "0 auto 24px",
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  borderRadius: 24,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 48,
                  boxShadow: "0 20px 40px rgba(99, 102, 241, 0.3)",
                }}
              >
                ♔
              </div>
              <Title level={3} style={{ color: "#fff", marginBottom: 12 }}>
                Ready to Compete?
              </Title>
              <Text style={{ color: "#94a3b8", display: "block", marginBottom: 24 }}>
                Join upcoming tournaments and showcase your chess skills
              </Text>
              <div
                style={{
                  background: "rgba(16, 185, 129, 0.1)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  borderRadius: 12,
                  padding: "16px 24px",
                }}
              >
                <Text style={{ color: "#10b981", fontSize: 14, fontWeight: 500 }}>
                  🎯 New tournaments added weekly
                </Text>
              </div>
            </div>
          </Col>
        </Row>
      </div>

      {/* CSS animation keyframes */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default HeroSection;

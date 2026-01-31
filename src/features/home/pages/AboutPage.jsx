/* eslint-disable react/no-unescaped-entities */
// src/features/home/pages/AboutPage.jsx
import { Layout, Typography, Row, Col, Card } from "antd";
import {
  TrophyOutlined,
  TeamOutlined,
  SafetyOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";

const { Content, Footer } = Layout;
const { Title, Paragraph } = Typography;

const AboutPage = () => {
  const features = [
    {
      icon: <TrophyOutlined style={{ fontSize: 48, color: "#1890ff" }} />,
      title: "Tournament Management",
      description:
        "Comprehensive tools for organizing and managing chess tournaments of all sizes.",
    },
    {
      icon: <TeamOutlined style={{ fontSize: 48, color: "#52c41a" }} />,
      title: "Participant Registration",
      description:
        "Easy participant registration and management with document verification.",
    },
    {
      icon: <SafetyOutlined style={{ fontSize: 48, color: "#faad14" }} />,
      title: "Secure Payments",
      description:
        "Integrated payment gateway with Razorpay for safe and secure transactions.",
    },
    {
      icon: <ThunderboltOutlined style={{ fontSize: 48, color: "#722ed1" }} />,
      title: "Real-time Updates",
      description:
        "Get instant notifications about tournament updates and results.",
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content>
        <div
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            padding: "80px 24px",
            textAlign: "center",
            color: "#fff",
          }}
        >
          <Title level={1} style={{ color: "#fff", marginBottom: 24 }}>
            About CrystalChess
          </Title>
          <Paragraph
            style={{
              fontSize: 18,
              color: "#fff",
              maxWidth: 800,
              margin: "0 auto",
            }}
          >
            India's leading chess tournament management platform, connecting
            players, organizers, and chess enthusiasts nationwide.
          </Paragraph>
        </div>

        <div style={{ maxWidth: 1200, margin: "60px auto", padding: "0 24px" }}>
          <Row gutter={[32, 32]}>
            <Col xs={24} md={12}>
              <Title level={2}>Our Mission</Title>
              <Paragraph style={{ fontSize: 16 }}>
                At CrystalChess, we're committed to revolutionizing chess
                tournament management in India. Our platform bridges the gap
                between tournament organizers and players, making it easier than
                ever to discover, register for, and participate in chess events
                across the country.
              </Paragraph>
              <Paragraph style={{ fontSize: 16 }}>
                We believe in transparency, efficiency, and creating a seamless
                experience for everyone involved in the chess community. From
                grassroots tournaments to national championships, CrystalChess
                is your trusted partner.
              </Paragraph>
            </Col>
            <Col xs={24} md={12}>
              <Title level={2}>Why Choose Us?</Title>
              <Paragraph style={{ fontSize: 16 }}>
                With years of experience in sports management and technology,
                we've built a platform that understands the unique needs of
                chess tournaments. Our user-friendly interface, robust features,
                and dedicated support team ensure that your tournament
                experience is nothing short of excellent.
              </Paragraph>
              <Paragraph style={{ fontSize: 16 }}>
                Whether you're a player looking for tournaments, a parent
                managing your child's participation, or an organizer running
                events, CrystalChess has the tools you need.
              </Paragraph>
            </Col>
          </Row>

          <Title
            level={2}
            style={{ textAlign: "center", marginTop: 60, marginBottom: 40 }}
          >
            Our Features
          </Title>
          <Row gutter={[24, 24]}>
            {features.map((feature, index) => (
              <Col xs={24} sm={12} md={6} key={index}>
                <Card hoverable style={{ textAlign: "center", height: "100%" }}>
                  <div style={{ marginBottom: 16 }}>{feature.icon}</div>
                  <Title level={4}>{feature.title}</Title>
                  <Paragraph>{feature.description}</Paragraph>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      </Content>

      <Footer
        style={{ textAlign: "center", background: "#001529", color: "#fff" }}
      >
        <p>© {new Date().getFullYear()} CrystalChess. All rights reserved.</p>
      </Footer>
    </Layout>
  );
};

export default AboutPage;

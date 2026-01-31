/* eslint-disable react/no-unescaped-entities */

// src/features/home/pages/HomePage.jsx
import PublicHeader from "../../../components/layout/PublicHeader";
import { Layout, Card, Button, Row, Col, Typography, Space, Tag } from "antd";
import {
  FacebookOutlined,
  TwitterOutlined,
  InstagramOutlined,
  YoutubeOutlined,
  LinkedinOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  WhatsAppOutlined,
  StarFilled,
  TrophyOutlined,
  CalculatorOutlined,
  CustomerServiceOutlined,
  BgColorsOutlined,
  EditOutlined,
  TranslationOutlined,
  ThunderboltOutlined,
  KeyOutlined,
  CommentOutlined,
  FireOutlined,
  SyncOutlined,
  SoundOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import FlashNewsMarquee from "../components/FlashNewsMarquee";

import UpcomingEventsSection from "../components/UpcomingEventsSection";
import TestimonialSlider from "../components/TestimonialSlider";

const { Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;

// Classes Data with Icons
const classes = [
  {
    id: 1,
    title: "Chess",
    description:
      "Learn the fundamentals of chess, from piece movement to basic checkmates. For all levels.",
    level: "Beginner",
    icon: <TrophyOutlined style={{ fontSize: 64, color: "#5b21b6" }} />,
  },
  {
    id: 2,
    title: "Abacus",
    description:
      "Master the art of mental calculation and improve concentration with the abacus.",
    level: "All Levels",
    icon: <CalculatorOutlined style={{ fontSize: 64, color: "#5b21b6" }} />,
  },
  {
    id: 3,
    title: "Western Dance",
    description:
      "Express yourself through movement with our energetic Western dance classes.",
    level: "All Levels",
    icon: (
      <CustomerServiceOutlined style={{ fontSize: 64, color: "#5b21b6" }} />
    ),
  },
  {
    id: 4,
    title: "Drawing",
    description:
      "Unleash your creativity and learn various drawing techniques from our experienced artists.",
    level: "All Levels",
    icon: <BgColorsOutlined style={{ fontSize: 64, color: "#5b21b6" }} />,
  },
  {
    id: 5,
    title: "Handwriting",
    description:
      "Improve your penmanship and develop beautiful, legible handwriting.",
    level: "All Levels",
    icon: <EditOutlined style={{ fontSize: 64, color: "#5b21b6" }} />,
  },
  {
    id: 6,
    title: "Hindi",
    description:
      "Learn to speak, read, and write Hindi with our comprehensive language course.",
    level: "All Levels",
    icon: <TranslationOutlined style={{ fontSize: 64, color: "#5b21b6" }} />,
  },
  {
    id: 7,
    title: "Karate",
    description:
      "Build discipline, confidence, and self-defense skills in our traditional karate class.",
    level: "All Levels",
    icon: <ThunderboltOutlined style={{ fontSize: 64, color: "#5b21b6" }} />,
  },
  {
    id: 8,
    title: "Keyboard",
    description:
      "Learn to play the keyboard, from reading music to performing your favorite songs.",
    level: "All Levels",
    icon: <KeyOutlined style={{ fontSize: 64, color: "#5b21b6" }} />,
  },
  {
    id: 9,
    title: "Spoken English",
    description:
      "Enhance your fluency, pronunciation, and confidence in speaking English.",
    level: "All Levels",
    icon: <CommentOutlined style={{ fontSize: 64, color: "#5b21b6" }} />,
  },
  {
    id: 10,
    title: "Silambam",
    description:
      "Discover the ancient Tamil martial art of Silambam, focusing on staff-fighting techniques.",
    level: "All Levels",
    icon: <FireOutlined style={{ fontSize: 64, color: "#5b21b6" }} />,
  },
  {
    id: 11,
    title: "Vedic Maths",
    description:
      "Unlock high-speed mental math techniques with our Vedic Maths course.",
    level: "All Levels",
    icon: <SyncOutlined style={{ fontSize: 64, color: "#5b21b6" }} />,
  },
  {
    id: 12,
    title: "Vocal",
    description:
      "Develop your singing voice and performance skills with our professional vocal coaching.",
    level: "All Levels",
    icon: <SoundOutlined style={{ fontSize: 64, color: "#5b21b6" }} />,
  },
];

const HomePage = () => {
  const navigate = useNavigate();

  const handleWhatsAppClick = () => {
    // Dummy WhatsApp link - you can update this later
    window.open("https://wa.me/919876543210", "_blank");
  };

  const handleEnrollClick = () => {
    navigate("/enroll");
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Header and Flash News are already in your layout */}
      {/* Public Header with Logo and Auth Buttons */}
      <PublicHeader />

      {/* Flash News */}
      <FlashNewsMarquee />
      <Content>
        {/* Upcoming Tournaments Section */}
        <div style={{ background: "#f0f2f5", padding: "60px 0" }}>
          <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px" }}>
            <Title
              level={2}
              style={{ textAlign: "center", fontSize: 36, marginBottom: 16 }}
            >
              Upcoming Tournaments
            </Title>
            <Paragraph
              style={{
                textAlign: "center",
                fontSize: 16,
                color: "#666",
                marginBottom: 48,
              }}
            >
              Discover and register for chess tournaments near you
            </Paragraph>
            <UpcomingEventsSection />
          </div>
        </div>

        {/* Classes Section */}
        <div style={{ padding: "80px 0", background: "#fff" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
            {/* Section Header */}
            <Title
              level={2}
              style={{ textAlign: "center", fontSize: 36, marginBottom: 16 }}
            >
              Elevate Your Skills
            </Title>
            <Paragraph
              style={{
                textAlign: "center",
                fontSize: 16,
                color: "#666",
                marginBottom: 48,
                maxWidth: 800,
                margin: "0 auto 48px",
              }}
            >
              Our expert-led classes cater to all ages and levels, from absolute
              beginners to aspiring masters.
            </Paragraph>

            {/* Free Demo Banner */}
            <div
              style={{
                background: "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)",
                borderLeft: "4px solid #F59E0B",
                padding: "24px 32px",
                borderRadius: 8,
                marginBottom: 48,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: 12,
                }}
              >
                <StarFilled style={{ fontSize: 24, color: "#F59E0B" }} />
                <Title level={4} style={{ margin: 0, fontSize: 20 }}>
                  Free Demo Classes Available!
                </Title>
              </div>
              <Paragraph
                style={{
                  fontSize: 15,
                  color: "#78350F",
                  marginBottom: 16,
                  lineHeight: 1.6,
                }}
              >
                Not sure which class is right for you or your child? We offer
                free demo sessions for all our subjects. It's a great way to
                meet our instructors and experience our teaching style
                firsthand.
              </Paragraph>
              <Button
                type="primary"
                size="large"
                icon={<WhatsAppOutlined />}
                onClick={handleWhatsAppClick}
                style={{
                  background: "#25D366",
                  borderColor: "#25D366",
                  fontWeight: 600,
                }}
              >
                Book a Free Demo
              </Button>
            </div>

            {/* Classes Grid */}
            <Row gutter={[24, 24]}>
              {classes.map((classItem) => (
                <Col xs={24} sm={12} md={8} lg={6} key={classItem.id}>
                  <Card
                    hoverable
                    style={{
                      height: "100%",
                      borderRadius: 12,
                      border: "1px solid #e5e7eb",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                    }}
                    bodyStyle={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      padding: "32px 24px",
                      height: "100%",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "translateY(-4px)";
                      e.currentTarget.style.boxShadow =
                        "0 12px 24px rgba(0,0,0,0.1)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "translateY(0)";
                      e.currentTarget.style.boxShadow = "none";
                    }}
                  >
                    {/* Icon Box */}
                    <div
                      style={{
                        width: "100%",
                        height: 160,
                        background:
                          "linear-gradient(135deg, #E9D5FF 0%, #DDD6FE 100%)",
                        borderRadius: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginBottom: 20,
                      }}
                    >
                      {classItem.icon}
                    </div>

                    {/* Level Badge */}
                    <Tag
                      color="blue"
                      style={{
                        marginBottom: 12,
                        borderRadius: 12,
                        padding: "2px 12px",
                        fontSize: 12,
                      }}
                    >
                      {classItem.level}
                    </Tag>

                    {/* Title */}
                    <Title
                      level={4}
                      style={{
                        marginBottom: 12,
                        fontSize: 18,
                        textAlign: "center",
                        minHeight: 50,
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {classItem.title}
                    </Title>

                    {/* Description */}
                    <Paragraph
                      style={{
                        color: "#666",
                        marginBottom: 20,
                        fontSize: 14,
                        textAlign: "center",
                        flex: 1,
                        lineHeight: 1.6,
                      }}
                    >
                      {classItem.description}
                    </Paragraph>

                    {/* Enroll Button */}
                    <Button
                      type="primary"
                      size="large"
                      block
                      onClick={handleEnrollClick}
                      style={{
                        background: "#5b21b6",
                        borderColor: "#5b21b6",
                        fontWeight: 600,
                        height: 44,
                        borderRadius: 8,
                      }}
                    >
                      Enroll Now
                    </Button>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        </div>

        {/* Testimonials Section */}
        <div style={{ padding: "80px 0", background: "#f0f2f5" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
            <Title
              level={2}
              style={{ textAlign: "center", fontSize: 36, marginBottom: 16 }}
            >
              What Our Players Say
            </Title>
            <Paragraph
              style={{
                textAlign: "center",
                fontSize: 16,
                color: "#666",
                marginBottom: 48,
              }}
            >
              Don't just take our word for it - hear from our community
            </Paragraph>
            <TestimonialSlider />
          </div>
        </div>
      </Content>

      {/* Footer */}
      <Footer
        style={{ background: "#001529", color: "#fff", padding: "60px 0 30px" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <Row gutter={[48, 32]}>
            {/* About Column */}
            <Col xs={24} sm={12} md={6}>
              <Title
                level={4}
                style={{ color: "#fff", marginBottom: 20, fontSize: 18 }}
              >
                CrystalChess
              </Title>
              <Paragraph
                style={{
                  color: "rgba(255,255,255,0.65)",
                  marginBottom: 20,
                  fontSize: 14,
                }}
              >
                India's premier chess tournament booking and management
                platform. Join thousands of players in their chess journey.
              </Paragraph>
            </Col>

            {/* Quick Links */}
            <Col xs={24} sm={12} md={6}>
              <Title
                level={4}
                style={{ color: "#fff", marginBottom: 20, fontSize: 18 }}
              >
                Quick Links
              </Title>
              <Space direction="vertical" size={12}>
                <a
                  href="/events"
                  style={{
                    color: "rgba(255,255,255,0.65)",
                    display: "block",
                    fontSize: 14,
                  }}
                >
                  Browse Tournaments
                </a>
                <a
                  href="/enroll"
                  style={{
                    color: "rgba(255,255,255,0.65)",
                    display: "block",
                    fontSize: 14,
                  }}
                >
                  Enroll in Classes
                </a>
                <a
                  href="/about"
                  style={{
                    color: "rgba(255,255,255,0.65)",
                    display: "block",
                    fontSize: 14,
                  }}
                >
                  About Us
                </a>
                <a
                  href="/contact"
                  style={{
                    color: "rgba(255,255,255,0.65)",
                    display: "block",
                    fontSize: 14,
                  }}
                >
                  Contact Us
                </a>
              </Space>
            </Col>

            {/* Contact Info */}
            <Col xs={24} sm={12} md={6}>
              <Title
                level={4}
                style={{ color: "#fff", marginBottom: 20, fontSize: 18 }}
              >
                Contact Us
              </Title>
              <Space direction="vertical" size={12} style={{ width: "100%" }}>
                <div
                  style={{
                    color: "rgba(255,255,255,0.65)",
                    display: "flex",
                    alignItems: "flex-start",
                    fontSize: 14,
                  }}
                >
                  <EnvironmentOutlined
                    style={{ marginRight: 12, marginTop: 4, fontSize: 16 }}
                  />
                  <span>
                    123 Chess Avenue, Bangalore, Karnataka - 560001, India
                  </span>
                </div>
                <div
                  style={{
                    color: "rgba(255,255,255,0.65)",
                    display: "flex",
                    alignItems: "center",
                    fontSize: 14,
                  }}
                >
                  <PhoneOutlined style={{ marginRight: 12, fontSize: 16 }} />
                  <span>+91 98765 43210</span>
                </div>
                <div
                  style={{
                    color: "rgba(255,255,255,0.65)",
                    display: "flex",
                    alignItems: "center",
                    fontSize: 14,
                  }}
                >
                  <MailOutlined style={{ marginRight: 12, fontSize: 16 }} />
                  <span>info@crystalchess.com</span>
                </div>
              </Space>
            </Col>

            {/* Social Media */}
            <Col xs={24} sm={12} md={6}>
              <Title
                level={4}
                style={{ color: "#fff", marginBottom: 20, fontSize: 18 }}
              >
                Follow Us
              </Title>
              <Space size={16} style={{ marginBottom: 20 }}>
                <a
                  href="#"
                  style={{ color: "rgba(255,255,255,0.65)", fontSize: 24 }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#1890ff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.65)")
                  }
                >
                  <FacebookOutlined />
                </a>
                <a
                  href="#"
                  style={{ color: "rgba(255,255,255,0.65)", fontSize: 24 }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#1890ff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.65)")
                  }
                >
                  <TwitterOutlined />
                </a>
                <a
                  href="#"
                  style={{ color: "rgba(255,255,255,0.65)", fontSize: 24 }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#1890ff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.65)")
                  }
                >
                  <InstagramOutlined />
                </a>
                <a
                  href="#"
                  style={{ color: "rgba(255,255,255,0.65)", fontSize: 24 }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#1890ff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.65)")
                  }
                >
                  <YoutubeOutlined />
                </a>
                <a
                  href="#"
                  style={{ color: "rgba(255,255,255,0.65)", fontSize: 24 }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "#1890ff")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "rgba(255,255,255,0.65)")
                  }
                >
                  <LinkedinOutlined />
                </a>
              </Space>
              <Paragraph
                style={{
                  color: "rgba(255,255,255,0.65)",
                  marginTop: 16,
                  marginBottom: 0,
                  fontSize: 13,
                }}
              >
                Stay connected for updates, tournament announcements, and chess
                tips!
              </Paragraph>
            </Col>
          </Row>

          {/* Copyright */}
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.1)",
              marginTop: 40,
              paddingTop: 30,
              textAlign: "center",
            }}
          >
            <Paragraph
              style={{
                color: "rgba(255,255,255,0.45)",
                marginBottom: 0,
                fontSize: 14,
              }}
            >
              © {new Date().getFullYear()} CrystalChess Tournament Management
              System. All rights reserved.
            </Paragraph>
          </div>
        </div>
      </Footer>
    </Layout>
  );
};

export default HomePage;

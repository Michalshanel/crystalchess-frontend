// src/features/support/pages/SupportPage.jsx
import { Row, Col, Card, Typography, Space } from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import PageHeader from "@/components/shared/PageHeader";
import SupportTicketForm from "../components/SupportTicketForm";

const { Title, Text, Paragraph } = Typography;

const SupportPage = () => {
  return (
    <>
      <PageHeader
        title="Contact & Support"
        subtitle="We're here to help! Reach out to us for any queries or assistance."
      />

      <Row gutter={[24, 24]}>
        {/* Contact Form */}
        <Col xs={24} lg={14}>
          <Card title="Send us a Message">
            <SupportTicketForm />
          </Card>
        </Col>

        {/* Contact Information */}
        <Col xs={24} lg={10}>
          <Card title="Get in Touch">
            <Space direction="vertical" size="large" style={{ width: "100%" }}>
              <div>
                <Space>
                  <MailOutlined style={{ fontSize: 20, color: "#1890ff" }} />
                  <div>
                    <Text strong>Email</Text>
                    <br />
                    <Text>support@crystalchess.com</Text>
                  </div>
                </Space>
              </div>

              <div>
                <Space>
                  <PhoneOutlined style={{ fontSize: 20, color: "#1890ff" }} />
                  <div>
                    <Text strong>Phone</Text>
                    <br />
                    <Text>+91 98765 43210</Text>
                  </div>
                </Space>
              </div>

              <div>
                <Space>
                  <EnvironmentOutlined
                    style={{ fontSize: 20, color: "#1890ff" }}
                  />
                  <div>
                    <Text strong>Address</Text>
                    <br />
                    <Text>
                      Crystal Chess Academy
                      <br />
                      123, Chess Street, Koramangala
                      <br />
                      Bangalore, Karnataka - 560034
                    </Text>
                  </div>
                </Space>
              </div>

              <div>
                <Space>
                  <ClockCircleOutlined
                    style={{ fontSize: 20, color: "#1890ff" }}
                  />
                  <div>
                    <Text strong>Support Hours</Text>
                    <br />
                    <Text>Monday - Saturday: 9:00 AM - 6:00 PM</Text>
                    <br />
                    <Text type="secondary">Sunday: Closed</Text>
                  </div>
                </Space>
              </div>
            </Space>
          </Card>

          {/* Quick Links */}
          <Card title="Quick Links" style={{ marginTop: 24 }}>
            <Space direction="vertical" style={{ width: "100%" }}>
              <a href="/faq">
                <Text>❓ Frequently Asked Questions</Text>
              </a>
              <a href="/events">
                <Text>📅 Browse Events</Text>
              </a>
              <a href="/enrollment">
                <Text>🎓 Chess Class Enrollment</Text>
              </a>
              <a href="/login">
                <Text>🔐 Login / Register</Text>
              </a>
            </Space>
          </Card>

          {/* Response Time */}
          <Card
            style={{
              marginTop: 24,
              background: "#e6f7ff",
              borderColor: "#1890ff",
            }}
          >
            <Title level={5}>⏱️ Response Time</Title>
            <Paragraph>
              We typically respond to all inquiries within{" "}
              <Text strong>24 hours</Text> during business days. For urgent
              matters, please call us directly.
            </Paragraph>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default SupportPage;

/* eslint-disable react/no-unescaped-entities */
// src/features/home/pages/ContactPage.jsx
import {
  Layout,
  Typography,
  Row,
  Col,
  Card,
  Form,
  Input,
  Button,
  message,
} from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { useState } from "react";

const { Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

const ContactPage = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const onFinish = async (values) => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      message.success("Thank you! We will get back to you soon.");
      form.resetFields();
      setLoading(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <MailOutlined style={{ fontSize: 32, color: "#1890ff" }} />,
      title: "Email",
      content: "support@crystalchess.com",
      link: "mailto:support@crystalchess.com",
    },
    {
      icon: <PhoneOutlined style={{ fontSize: 32, color: "#52c41a" }} />,
      title: "Phone",
      content: "+91 9876543210",
      link: "tel:+919876543210",
    },
    {
      icon: <EnvironmentOutlined style={{ fontSize: 32, color: "#faad14" }} />,
      title: "Address",
      content: "Mumbai, Maharashtra, India",
      link: null,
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
            Contact Us
          </Title>
          <Paragraph style={{ fontSize: 18, color: "#fff" }}>
            Have questions? We'd love to hear from you.
          </Paragraph>
        </div>

        <div style={{ maxWidth: 1200, margin: "60px auto", padding: "0 24px" }}>
          <Row gutter={[48, 48]}>
            <Col xs={24} md={12}>
              <Title level={2}>Get in Touch</Title>
              <Paragraph style={{ fontSize: 16, marginBottom: 40 }}>
                Fill out the form and our team will get back to you within 24
                hours.
              </Paragraph>

              <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                size="large"
              >
                <Form.Item
                  name="name"
                  label="Full Name"
                  rules={[
                    { required: true, message: "Please enter your name" },
                  ]}
                >
                  <Input placeholder="Enter your name" />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="Email Address"
                  rules={[
                    { required: true, message: "Please enter your email" },
                    { type: "email", message: "Please enter a valid email" },
                  ]}
                >
                  <Input placeholder="Enter your email" />
                </Form.Item>

                <Form.Item
                  name="subject"
                  label="Subject"
                  rules={[{ required: true, message: "Please enter subject" }]}
                >
                  <Input placeholder="Enter subject" />
                </Form.Item>

                <Form.Item
                  name="message"
                  label="Message"
                  rules={[
                    { required: true, message: "Please enter your message" },
                  ]}
                >
                  <TextArea rows={6} placeholder="Enter your message" />
                </Form.Item>

                <Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    icon={<SendOutlined />}
                    loading={loading}
                    block
                  >
                    Send Message
                  </Button>
                </Form.Item>
              </Form>
            </Col>

            <Col xs={24} md={12}>
              <Title level={2}>Contact Information</Title>
              <Paragraph style={{ fontSize: 16, marginBottom: 40 }}>
                Reach out to us through any of these channels.
              </Paragraph>

              {contactInfo.map((info, index) => (
                <Card
                  key={index}
                  style={{ marginBottom: 24 }}
                  hoverable={!!info.link}
                  onClick={() => info.link && window.open(info.link)}
                >
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div style={{ marginRight: 24 }}>{info.icon}</div>
                    <div>
                      <Text
                        strong
                        style={{
                          display: "block",
                          fontSize: 16,
                          marginBottom: 4,
                        }}
                      >
                        {info.title}
                      </Text>
                      <Text type="secondary">{info.content}</Text>
                    </div>
                  </div>
                </Card>
              ))}

              <Card
                style={{
                  marginTop: 40,
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "#fff",
                }}
              >
                <Title level={4} style={{ color: "#fff", marginBottom: 16 }}>
                  Business Hours
                </Title>
                <Text style={{ color: "#fff", display: "block" }}>
                  Monday - Friday: 9:00 AM - 6:00 PM
                </Text>
                <Text style={{ color: "#fff", display: "block" }}>
                  Saturday: 10:00 AM - 4:00 PM
                </Text>
                <Text style={{ color: "#fff", display: "block" }}>
                  Sunday: Closed
                </Text>
              </Card>
            </Col>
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

export default ContactPage;

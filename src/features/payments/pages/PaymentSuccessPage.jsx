// src/features/payments/pages/PaymentSuccessPage.jsx
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Result, Button, Card, Descriptions, Space, Typography, Tag, Row, Col, Divider } from "antd";
import {
  CheckCircleOutlined,
  PrinterOutlined,
  HomeOutlined,
  CalendarOutlined,
  EnvironmentOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";

const { Title, Text } = Typography;

const PaymentSuccessPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Get booking and event from navigation state
  const booking = location.state?.booking;
  const event = location.state?.event;
  const paymentMethod = location.state?.paymentMethod || "Online Payment";

  // Celebrate with confetti
  useEffect(() => {
    if (booking) {
      const container = document.createElement("div");
      container.innerHTML = "🎉🎊✨🎉🎊✨";
      container.style.cssText = `
        position: fixed;
        top: 20%;
        left: 50%;
        transform: translateX(-50%);
        font-size: 48px;
        animation: fadeOut 3s forwards;
        pointer-events: none;
        z-index: 1000;
      `;
      document.body.appendChild(container);
      setTimeout(() => container.remove(), 3000);
    }
  }, [booking]);

  const handlePrintReceipt = () => {
    window.print();
  };

  if (!booking) {
    return (
      <div style={{ maxWidth: 600, margin: "50px auto", padding: "0 24px" }}>
        <Result
          status="success"
          title="Payment Successful!"
          subTitle="Your booking has been confirmed. Check your email for details."
          extra={[
            <Button
              key="bookings"
              type="primary"
              onClick={() => navigate("/player/bookings")}
            >
              View My Bookings
            </Button>,
            <Button key="home" onClick={() => navigate("/")}>
              Go to Home
            </Button>,
          ]}
        />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 24px" }}>
      <style>
        {`
          @keyframes fadeOut {
            0% { opacity: 1; transform: translateX(-50%) scale(1); }
            100% { opacity: 0; transform: translateX(-50%) scale(2); }
          }

          @media print {
            body * {
              visibility: hidden;
            }
            .print-area, .print-area * {
              visibility: visible;
            }
            .print-area {
              position: absolute;
              left: 0;
              top: 0;
              width: 100%;
              padding: 20px;
            }
            .no-print {
              display: none !important;
            }
            .ant-card {
              box-shadow: none !important;
              border: 1px solid #ddd !important;
            }
          }
        `}
      </style>

      {/* Success Header */}
      <Card className="no-print" style={{ textAlign: "center", marginBottom: 24 }}>
        <CheckCircleOutlined style={{ color: "#52c41a", fontSize: 64, marginBottom: 16 }} />
        <Title level={2} style={{ marginBottom: 8 }}>Payment Successful!</Title>
        <Text type="secondary" style={{ fontSize: 16 }}>
          Your booking has been confirmed successfully.
        </Text>
        <div style={{ marginTop: 16 }}>
          <Tag color="blue" style={{ fontSize: 18, padding: "8px 16px" }}>
            {booking.bookingReference}
          </Tag>
        </div>
        <Divider />
        <Space size="middle" wrap style={{ justifyContent: "center" }}>
          <Button
            icon={<PrinterOutlined />}
            onClick={handlePrintReceipt}
            size="large"
          >
            Print Receipt
          </Button>
          <Button
            type="primary"
            icon={<UnorderedListOutlined />}
            onClick={() => navigate("/player/bookings")}
            size="large"
          >
            View My Bookings
          </Button>
          <Button
            icon={<HomeOutlined />}
            onClick={() => navigate("/")}
            size="large"
          >
            Go to Home
          </Button>
        </Space>
      </Card>

      {/* Printable Receipt Area */}
      <div className="print-area">
        {/* Receipt Header - Only visible in print */}
        <div style={{ textAlign: "center", marginBottom: 24, display: "none" }} className="print-only">
          <Title level={3}>CrystalChess Tournament</Title>
          <Title level={4}>Booking Confirmation</Title>
        </div>

        <Row gutter={[24, 24]}>
          {/* Booking Details */}
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <CheckCircleOutlined style={{ color: "#52c41a" }} />
                  <span>Booking Information</span>
                </Space>
              }
              size="small"
            >
              <Descriptions column={1} size="small" labelStyle={{ fontWeight: 500, width: 140 }}>
                <Descriptions.Item label="Reference">
                  <Text strong copyable={{ tooltips: false }}>
                    {booking.bookingReference}
                  </Text>
                </Descriptions.Item>
                <Descriptions.Item label="Booking ID">
                  {booking.bookingId}
                </Descriptions.Item>
                <Descriptions.Item label="Booking Status">
                  <Tag color="green">{booking.bookingStatus || "CONFIRMED"}</Tag>
                </Descriptions.Item>
                <Descriptions.Item label="Payment Status">
                  <Tag color="green">{booking.paymentStatus || "PAID"}</Tag>
                </Descriptions.Item>
                <Descriptions.Item label="Payment Method">
                  {paymentMethod}
                </Descriptions.Item>
                <Descriptions.Item label="Booking Date">
                  {booking.bookingDate
                    ? dayjs(booking.bookingDate).format("MMM DD, YYYY h:mm A")
                    : dayjs().format("MMM DD, YYYY h:mm A")}
                </Descriptions.Item>
              </Descriptions>
            </Card>
          </Col>

          {/* Event Details */}
          <Col xs={24} lg={12}>
            <Card
              title={
                <Space>
                  <CalendarOutlined style={{ color: "#1890ff" }} />
                  <span>Event Details</span>
                </Space>
              }
              size="small"
            >
              <Descriptions column={1} size="small" labelStyle={{ fontWeight: 500, width: 140 }}>
                <Descriptions.Item label="Event Name">
                  <Text strong>{event?.eventName || booking.event?.eventName || "N/A"}</Text>
                </Descriptions.Item>
                <Descriptions.Item label="Event Date">
                  <Space>
                    <CalendarOutlined />
                    {(event?.eventDates?.[0] || booking.eventDates?.[0])
                      ? dayjs(event?.eventDates?.[0] || booking.eventDates?.[0]).format("ddd, MMM DD, YYYY")
                      : "TBD"}
                  </Space>
                </Descriptions.Item>
                <Descriptions.Item label="Location">
                  <Space>
                    <EnvironmentOutlined />
                    {event?.location || booking.event?.location || "TBD"}
                  </Space>
                </Descriptions.Item>
                <Descriptions.Item label="Participants">
                  {booking.participants?.length || 0} participant(s)
                </Descriptions.Item>
              </Descriptions>
            </Card>
          </Col>

          {/* Payment Summary */}
          <Col xs={24}>
            <Card
              title="Payment Summary"
              size="small"
            >
              <Row justify="space-between" align="middle">
                <Col>
                  <Text type="secondary">Total Amount Paid</Text>
                </Col>
                <Col>
                  <Text strong style={{ fontSize: 28, color: "#52c41a" }}>
                    ₹{(booking.amountPaid || 0).toLocaleString()}
                  </Text>
                </Col>
              </Row>
            </Card>
          </Col>

          {/* Next Steps */}
          <Col xs={24}>
            <Card title="Important Information" size="small">
              <Space direction="vertical" size="small" style={{ width: "100%" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckCircleOutlined style={{ color: "#52c41a", marginTop: 4 }} />
                  <Text>A confirmation email has been sent to your registered email address.</Text>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckCircleOutlined style={{ color: "#52c41a", marginTop: 4 }} />
                  <Text>Please arrive at the venue 30 minutes before the event starts.</Text>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckCircleOutlined style={{ color: "#52c41a", marginTop: 4 }} />
                  <Text>Carry a valid ID proof and this booking confirmation.</Text>
                </div>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckCircleOutlined style={{ color: "#52c41a", marginTop: 4 }} />
                  <Text>For any queries, contact the event organizer.</Text>
                </div>
              </Space>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;

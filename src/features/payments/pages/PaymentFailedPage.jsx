/* eslint-disable react/no-unescaped-entities */
// src/features/payments/pages/PaymentFailedPage.jsx
import { useParams, useNavigate } from "react-router-dom";
import { Result, Button, Card, Alert, Space, Typography } from "antd";
import {
  CloseCircleOutlined,
  ReloadOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { bookingService } from "@/api/services/booking.service";
import { PAYMENT_ROUTES, PLAYER_ROUTES } from "@/routes/routePaths";

const { Title, Text, Paragraph } = Typography;

const PaymentFailedPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();

  // Fetch booking details
  const { data: bookingData } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: () => bookingService.getBookingById(bookingId),
    enabled: !!bookingId,
  });

  const booking = bookingData?.data;

  const handleRetryPayment = () => {
    navigate(PAYMENT_ROUTES.CHECKOUT.replace(":bookingId", bookingId));
  };

  return (
    <div style={{ maxWidth: 700, margin: "60px auto", padding: "0 24px" }}>
      <Result
        status="error"
        icon={<CloseCircleOutlined style={{ color: "#ff4d4f" }} />}
        title={<Title level={2}>Payment Failed</Title>}
        subTitle={
          <Space direction="vertical" size="small">
            <Text>Unfortunately, your payment could not be processed.</Text>
            {booking && (
              <Text type="secondary">
                Booking Reference: {booking.bookingReference}
              </Text>
            )}
          </Space>
        }
        extra={[
          <Button
            key="retry"
            type="primary"
            icon={<ReloadOutlined />}
            onClick={handleRetryPayment}
            size="large"
          >
            Retry Payment
          </Button>,
          <Button
            key="home"
            icon={<HomeOutlined />}
            onClick={() => navigate(PLAYER_ROUTES.DASHBOARD)}
          >
            Go to Dashboard
          </Button>,
        ]}
      />

      {/* Common Reasons */}
      <Card
        title="Common Reasons for Payment Failure"
        style={{ marginTop: 32 }}
      >
        <Space direction="vertical" style={{ width: "100%" }}>
          <Alert
            message="Insufficient Funds"
            description="Please ensure you have sufficient balance in your account."
            type="info"
            showIcon
          />
          <Alert
            message="Card Declined"
            description="Your card may have been declined by the bank. Please contact your bank or try a different card."
            type="info"
            showIcon
          />
          <Alert
            message="Payment Gateway Issues"
            description="Sometimes payment gateways face technical issues. Please try again after some time."
            type="info"
            showIcon
          />
          <Alert
            message="Incorrect Details"
            description="Please verify your card details, CVV, and OTP before retrying."
            type="info"
            showIcon
          />
        </Space>
      </Card>

      {/* What Happens Next */}
      <Card title="What Happens Next?" style={{ marginTop: 24 }}>
        <Space direction="vertical">
          <Paragraph>
            <Text>
              📌 Your booking is still <Text strong>PENDING</Text> and not
              confirmed yet.
            </Text>
          </Paragraph>
          <Paragraph>
            <Text>
              📌 You can retry the payment anytime before the event starts.
            </Text>
          </Paragraph>
          <Paragraph>
            <Text>
              📌 If you continue to face issues, please contact our support
              team.
            </Text>
          </Paragraph>
          <Paragraph>
            <Text>
              📌 No amount has been deducted from your account for failed
              transactions.
            </Text>
          </Paragraph>
        </Space>
      </Card>

      {/* Support */}
      <Card title="Need Help?" style={{ marginTop: 24 }}>
        <Space direction="vertical">
          <Text>
            If you're facing persistent issues with payment, please contact us:
          </Text>
          <Text>📧 Email: support@crystalchess.com</Text>
          <Text>📞 Phone: +91 98765 43210</Text>
          <Text>⏰ Support Hours: 9 AM - 6 PM (Mon-Sat)</Text>
        </Space>
      </Card>
    </div>
  );
};

export default PaymentFailedPage;

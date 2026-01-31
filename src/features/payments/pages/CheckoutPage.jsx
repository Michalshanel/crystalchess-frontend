// src/features/payments/pages/CheckoutPage.jsx
import { useState, useMemo } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import {
  Card,
  Row,
  Col,
  Button,
  Spin,
  Alert,
  Divider,
  Radio,
  Space,
  Result,
  message,
  Descriptions,
  Tag,
} from "antd";
import {
  CreditCardOutlined,
  WalletOutlined,
  CheckCircleOutlined,
  ArrowLeftOutlined,
  GlobalOutlined,
  EnvironmentOutlined,
} from "@ant-design/icons";
import { useQuery, useMutation } from "@tanstack/react-query";
import { bookingService } from "@/api/services/booking.service";
import useAuthStore from "@/store/authStore";
import dayjs from "dayjs";

const CheckoutPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthStore();

  const [paymentMode, setPaymentMode] = useState("online");
  const [processing, setProcessing] = useState(false);

  // Get booking from navigation state or fetch it
  const bookingFromState = location.state?.booking;
  const eventFromState = location.state?.event;

  // Fetch booking details only if not passed via state
  const { data: bookingData, isLoading: loadingBooking } = useQuery({
    queryKey: ["booking", bookingId],
    queryFn: () => bookingService.getBookingById(bookingId),
    enabled: !!bookingId && !bookingFromState,
  });

  const booking = bookingFromState || bookingData?.data;
  const event = eventFromState || booking?.event;

  // Calculate price breakdown
  const priceBreakdown = useMemo(() => {
    if (!booking || !event) return null;

    const participants = booking.participants || [];
    const entryFee = Number(event.entryFee || 0);
    const isOnline = event.isOnline || false;
    const govtConcessionType = event.govtConcessionType;
    const govtConcessionValue = Number(event.govtConcessionValue || 0);
    const hasConcession = govtConcessionType && govtConcessionValue > 0;

    const subtotal = entryFee * participants.length;
    let totalConcession = 0;
    let govtStudentCount = 0;

    if (hasConcession) {
      participants.forEach((p) => {
        if (p.isGovtStudent) {
          govtStudentCount++;
          if (govtConcessionType === "RUPEES") {
            totalConcession += Math.min(govtConcessionValue, entryFee);
          } else if (govtConcessionType === "PERCENTAGE") {
            totalConcession += (entryFee * govtConcessionValue) / 100;
          }
        }
      });
    }

    const platformFee = isOnline ? 0 : 10 * participants.length;
    const totalAmount = booking.amountPaid || (subtotal - totalConcession + platformFee);

    return {
      entryFee,
      participantCount: participants.length,
      subtotal,
      totalConcession,
      govtStudentCount,
      platformFee,
      totalAmount,
      isOnline,
      hasConcession,
      concessionType: govtConcessionType,
      concessionValue: govtConcessionValue,
    };
  }, [booking, event]);

  // Handle payment completion
  const handleDummyPayment = async () => {
    setProcessing(true);

    try {
      // Simulate payment processing delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Call API to confirm payment
      const paymentMethod = paymentMode === "online" ? "Online Payment" : "Pay at Venue";
      const response = await bookingService.confirmPayment(booking.bookingId, paymentMethod);

      message.success("Payment successful!");

      // Navigate to success page with updated booking
      navigate("/payment/success", {
        state: {
          booking: response.data || booking,
          event,
          paymentMethod,
        }
      });
    } catch (error) {
      message.error(error.response?.data?.message || "Payment failed. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (loadingBooking) {
    return (
      <div style={{ textAlign: "center", padding: "100px 0" }}>
        <Spin size="large" />
        <p style={{ marginTop: 16 }}>Loading checkout details...</p>
      </div>
    );
  }

  if (!booking) {
    return (
      <div style={{ maxWidth: 600, margin: "50px auto", padding: "0 24px" }}>
        <Result
          status="error"
          title="Booking Not Found"
          subTitle="The booking you're trying to pay for doesn't exist or has expired."
          extra={[
            <Button key="events" type="primary" onClick={() => navigate("/events")}>
              Browse Events
            </Button>,
            <Button key="back" onClick={() => navigate(-1)}>
              Go Back
            </Button>,
          ]}
        />
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px" }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate(-1)}
          style={{ marginBottom: 16 }}
        >
          Back
        </Button>
        <h1 style={{ margin: 0 }}>Checkout</h1>
        <p style={{ color: "#666" }}>Complete your booking payment</p>
      </div>

      <Row gutter={[24, 24]}>
        {/* Booking Summary */}
        <Col xs={24} lg={14}>
          <Card title="Booking Summary">
            <Descriptions column={1} bordered size="small">
              <Descriptions.Item label="Booking Reference">
                <Tag color="blue">{booking.bookingReference}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Event">
                {event?.eventName || "N/A"}
              </Descriptions.Item>
              <Descriptions.Item label="Date">
                {event?.eventDates?.[0]
                  ? dayjs(event.eventDates[0]).format("dddd, MMMM DD, YYYY")
                  : "TBD"}
              </Descriptions.Item>
              <Descriptions.Item label="Venue">
                {event?.location || "TBD"}
              </Descriptions.Item>
              <Descriptions.Item label="Event Mode">
                <Tag color={event?.isOnline ? "blue" : "green"}>
                  {event?.isOnline ? (
                    <><GlobalOutlined /> Online</>
                  ) : (
                    <><EnvironmentOutlined /> Offline</>
                  )}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Participants">
                {booking.participants?.length || 0} participant(s)
              </Descriptions.Item>
              {priceBreakdown?.govtStudentCount > 0 && (
                <Descriptions.Item label="Govt. Students">
                  <Tag color="orange">{priceBreakdown.govtStudentCount} eligible for discount</Tag>
                </Descriptions.Item>
              )}
              <Descriptions.Item label="Status">
                <Tag color={booking.bookingStatus === "CONFIRMED" ? "green" : "orange"}>
                  {booking.bookingStatus}
                </Tag>
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Payment Method Selection */}
          <Card title="Payment Method" style={{ marginTop: 24 }}>
            <Radio.Group
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
              style={{ width: "100%" }}
            >
              <Space direction="vertical" style={{ width: "100%" }}>
                <Radio value="online">
                  <Space>
                    <CreditCardOutlined style={{ fontSize: 18, color: "#1890ff" }} />
                    <div>
                      <div style={{ fontWeight: 500 }}>Online Payment</div>
                      <div style={{ fontSize: 12, color: "#666" }}>
                        UPI, Credit/Debit Card, Net Banking
                      </div>
                    </div>
                  </Space>
                </Radio>
                <Radio value="offline">
                  <Space>
                    <WalletOutlined style={{ fontSize: 18, color: "#52c41a" }} />
                    <div>
                      <div style={{ fontWeight: 500 }}>Pay at Venue</div>
                      <div style={{ fontSize: 12, color: "#666" }}>
                        Cash or Bank Transfer at the event
                      </div>
                    </div>
                  </Space>
                </Radio>
              </Space>
            </Radio.Group>
          </Card>
        </Col>

        {/* Payment Actions */}
        <Col xs={24} lg={10}>
          <Card>
            <div style={{ textAlign: "center" }}>
              <h3 style={{ marginBottom: 8 }}>Payment Summary</h3>

              {priceBreakdown && (
                <Descriptions column={1} size="small" style={{ textAlign: "left", marginBottom: 16 }}>
                  <Descriptions.Item label="Entry Fee">
                    {priceBreakdown.participantCount} × ₹{priceBreakdown.entryFee.toLocaleString()}
                  </Descriptions.Item>
                  {priceBreakdown.totalConcession > 0 && (
                    <Descriptions.Item label="Govt. Discount">
                      <span style={{ color: "#52c41a" }}>- ₹{priceBreakdown.totalConcession.toLocaleString()}</span>
                    </Descriptions.Item>
                  )}
                  {priceBreakdown.platformFee > 0 && (
                    <Descriptions.Item label="Platform Fee">
                      <span style={{ color: "#8c8c8c" }}>+ ₹{priceBreakdown.platformFee.toLocaleString()}</span>
                    </Descriptions.Item>
                  )}
                </Descriptions>
              )}

              <h1 style={{ fontSize: 42, color: "#1890ff", margin: "16px 0" }}>
                ₹{(booking.amountPaid || 0).toLocaleString()}
              </h1>

              <Divider />

              <Button
                type="primary"
                size="large"
                block
                loading={processing}
                onClick={handleDummyPayment}
                icon={paymentMode === "online" ? <CreditCardOutlined /> : <WalletOutlined />}
                style={{ height: 50, fontSize: 16 }}
              >
                {processing
                  ? "Processing..."
                  : paymentMode === "online"
                  ? "Pay Now"
                  : "Confirm Booking (Pay Later)"}
              </Button>

              <p style={{ marginTop: 16, fontSize: 12, color: "#999" }}>
                {paymentMode === "online"
                  ? "Secure payment - Demo mode"
                  : "Payment will be collected at the venue"}
              </p>
            </div>
          </Card>

          {/* Info */}
          <Alert
            message="Demo Payment"
            description="This is a demo payment page. Click the button above to simulate a successful payment."
            type="info"
            showIcon
            style={{ marginTop: 16 }}
          />
        </Col>
      </Row>
    </div>
  );
};

export default CheckoutPage;

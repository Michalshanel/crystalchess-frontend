// src/features/events/pages/BookEventPage.jsx
import { Card, Steps, Button, Result, Spin, Descriptions, Tag, Divider, Typography } from "antd";
import { CheckCircleOutlined, GlobalOutlined, EnvironmentOutlined } from "@ant-design/icons";
import { useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";

const { Text } = Typography;
import PageHeader from "../../../components/shared/PageHeader";
import BookingForm from "../components/BookingForm";
import useEventDetails from "../hooks/useEventDetails";

const { Step } = Steps;

const BookEventPage = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [bookingData, setBookingData] = useState(null);

  const { data: event, isLoading } = useEventDetails(eventId);

  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "400px",
        }}
      >
        <Spin size="large" tip="Loading event details..." />
      </div>
    );
  }

  if (!event) {
    return (
      <Result
        status="404"
        title="Event Not Found"
        extra={
          <Button type="primary" onClick={() => navigate("/events")}>
            Browse Events
          </Button>
        }
      />
    );
  }

  const steps = [
    {
      title: "Select Participants",
      content: "select-participants",
    },
    {
      title: "Review & Confirm",
      content: "review",
    },
    {
      title: "Payment",
      content: "payment",
    },
  ];

  const handleBookingSubmit = (data) => {
    setBookingData(data);
    setCurrentStep(1);
  };

  const handleConfirm = () => {
    // Navigate to payment page with booking data in state
    navigate(`/payment/checkout/${bookingData.bookingId}`, {
      state: { booking: bookingData, event }
    });
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  return (
    <>
      <PageHeader
        title={`Book: ${event.eventName}`}
        subtitle="Complete the booking process in 3 simple steps"
      />

      <Card style={{ marginBottom: 24 }}>
        <Steps current={currentStep}>
          {steps.map((item) => (
            <Step key={item.title} title={item.title} />
          ))}
        </Steps>
      </Card>

      <div style={{ minHeight: 400 }}>
        {currentStep === 0 && (
          <BookingForm event={event} onSubmit={handleBookingSubmit} />
        )}

        {currentStep === 1 && bookingData && (
          <Card title="Review Your Booking">
            <Descriptions title="Event Details" column={1} bordered size="small" style={{ marginBottom: 24 }}>
              <Descriptions.Item label="Tournament">
                {event.eventName}
              </Descriptions.Item>
              <Descriptions.Item label="Event Mode">
                <Tag color={event.isOnline ? "blue" : "green"}>
                  {event.isOnline ? (
                    <><GlobalOutlined /> Online Event</>
                  ) : (
                    <><EnvironmentOutlined /> Offline Event</>
                  )}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Date">
                {Array.isArray(event.eventDates) && event.eventDates.length > 0
                  ? new Date(event.eventDates[0]).toLocaleDateString()
                  : "TBD"}
              </Descriptions.Item>
              <Descriptions.Item label="Venue">
                {event.location}
              </Descriptions.Item>
            </Descriptions>

            <Descriptions title="Booking Details" column={1} bordered size="small" style={{ marginBottom: 24 }}>
              <Descriptions.Item label="Booking Reference">
                <Tag color="blue">{bookingData.bookingReference || "N/A"}</Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Participants">
                {bookingData.participants?.length || 0} participant(s)
              </Descriptions.Item>
              {bookingData.participants?.filter(p => p.isGovtStudent).length > 0 && (
                <Descriptions.Item label="Govt. Students">
                  <Tag color="orange">
                    {bookingData.participants.filter(p => p.isGovtStudent).length} eligible for discount
                  </Tag>
                </Descriptions.Item>
              )}
            </Descriptions>

            <Card
              size="small"
              title="Payment Summary"
              style={{ marginBottom: 24, background: "#f6ffed", borderColor: "#b7eb8f" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Text strong style={{ fontSize: 16 }}>Total Amount</Text>
                <Text strong style={{ fontSize: 24, color: "#52c41a" }}>
                  ₹{(bookingData.amountPaid || bookingData.totalAmount || 0).toLocaleString()}
                </Text>
              </div>
            </Card>

            <div style={{ display: "flex", gap: 12 }}>
              <Button onClick={handleBack}>Back</Button>
              <Button type="primary" onClick={handleConfirm}>
                Proceed to Payment
              </Button>
            </div>
          </Card>
        )}
      </div>
    </>
  );
};

export default BookEventPage;

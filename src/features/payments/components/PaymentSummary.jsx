// src/features/payments/components/PaymentSummary.jsx
import { Descriptions, Divider, Typography, Space, Tag, Alert } from "antd";
import { formatCurrency, formatDate, formatEventDates } from "@/lib/formatters";
import {
  CalendarOutlined,
  EnvironmentOutlined,
  UserOutlined,
  TrophyOutlined,
  GlobalOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

const PaymentSummary = ({ booking }) => {
  if (!booking) return null;

  const event = booking.event;
  const participants = booking.participants || [];
  const entryFeePerParticipant = event?.entryFee || 0;
  const numberOfParticipants = participants.length;
  const subtotal = entryFeePerParticipant * numberOfParticipants;

  // Calculate platform fee (₹10 per participant for offline events)
  const isOnline = event?.isOnline || false;
  const platformFeePerParticipant = 10;
  const platformFee = isOnline ? 0 : platformFeePerParticipant * numberOfParticipants;

  // Calculate government student concession
  const govtConcessionType = event?.govtConcessionType;
  const govtConcessionValue = Number(event?.govtConcessionValue || 0);
  const hasConcession = govtConcessionType && govtConcessionValue > 0;

  let totalConcession = 0;
  let govtStudentCount = 0;

  if (hasConcession) {
    participants.forEach((p) => {
      if (p.isGovtStudent) {
        govtStudentCount++;
        if (govtConcessionType === "RUPEES") {
          totalConcession += Math.min(govtConcessionValue, entryFeePerParticipant);
        } else if (govtConcessionType === "PERCENTAGE") {
          totalConcession += (entryFeePerParticipant * govtConcessionValue) / 100;
        }
      }
    });
  }

  const totalAmount = booking.amountPaid || (subtotal - totalConcession + platformFee);

  return (
    <div>
      {/* Event Details */}
      <Space direction="vertical" size="middle" style={{ width: "100%" }}>
        <div>
          <Title level={4} style={{ marginBottom: 8 }}>
            {event?.eventName}
          </Title>
          <Space size="large" wrap>
            <Space>
              <CalendarOutlined />
              <Text>{formatEventDates(event?.eventDates)}</Text>
            </Space>
            <Space>
              <EnvironmentOutlined />
              <Text>{event?.location}</Text>
            </Space>
            <Space>
              {isOnline ? <GlobalOutlined /> : <EnvironmentOutlined />}
              <Tag color={isOnline ? "blue" : "green"}>
                {isOnline ? "Online Event" : "Offline Event"}
              </Tag>
            </Space>
            {event?.eventType && (
              <Space>
                <TrophyOutlined />
                <Tag color="purple">{event?.eventType?.replace(/_/g, " ")}</Tag>
              </Space>
            )}
          </Space>
        </div>

        <Divider style={{ margin: "16px 0" }} />

        {/* Participants List */}
        <div>
          <Title level={5}>
            <UserOutlined /> Participants ({numberOfParticipants})
          </Title>
          <Space direction="vertical" style={{ width: "100%" }}>
            {participants.map((participant, index) => (
              <div
                key={participant.participantId}
                style={{
                  padding: "12px",
                  background: "#f5f5f5",
                  borderRadius: "6px",
                }}
              >
                <Space size="large" wrap>
                  <Text strong>
                    {index + 1}. {participant.fullName}
                  </Text>
                  {participant.categoryCode && (
                    <Tag>{participant.categoryCode}</Tag>
                  )}
                  {participant.isGovtStudent && hasConcession && (
                    <Tag color="orange" icon={<CheckCircleOutlined />}>
                      Govt. Student
                    </Tag>
                  )}
                  <Text type="secondary">
                    {formatCurrency(entryFeePerParticipant)}
                  </Text>
                </Space>
              </div>
            ))}
          </Space>
        </div>

        <Divider style={{ margin: "16px 0" }} />

        {/* Price Breakdown */}
        <div>
          <Title level={5}>Price Breakdown</Title>
          <Descriptions column={1} size="small">
            <Descriptions.Item label="Entry Fee per Participant">
              {formatCurrency(entryFeePerParticipant)}
            </Descriptions.Item>
            <Descriptions.Item label="Number of Participants">
              {numberOfParticipants}
            </Descriptions.Item>
            <Descriptions.Item label="Subtotal">
              <Text>{formatCurrency(subtotal)}</Text>
            </Descriptions.Item>
            {totalConcession > 0 && (
              <Descriptions.Item label={`Govt. Student Discount (${govtStudentCount} student${govtStudentCount > 1 ? "s" : ""})`}>
                <Text type="success">- {formatCurrency(totalConcession)}</Text>
              </Descriptions.Item>
            )}
            {platformFee > 0 && (
              <Descriptions.Item label={`Platform Fee (${numberOfParticipants} × ₹10)`}>
                <Text type="secondary">+ {formatCurrency(platformFee)}</Text>
              </Descriptions.Item>
            )}
          </Descriptions>

          {hasConcession && govtStudentCount === 0 && (
            <Alert
              message="Govt. student concession available"
              description={`This event offers ${govtConcessionType === "PERCENTAGE" ? `${govtConcessionValue}%` : `₹${govtConcessionValue}`} discount for government school students.`}
              type="info"
              showIcon
              style={{ marginTop: 12, marginBottom: 12 }}
            />
          )}

          <Divider dashed style={{ margin: "12px 0" }} />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px",
              background: "#e6f7ff",
              borderRadius: "6px",
            }}
          >
            <Title level={4} style={{ margin: 0 }}>
              Total Amount
            </Title>
            <Title level={3} style={{ margin: 0, color: "#1890ff" }}>
              {formatCurrency(totalAmount)}
            </Title>
          </div>
        </div>

        {/* Booking Info */}
        <div style={{ marginTop: 16 }}>
          <Descriptions column={1} size="small" bordered>
            <Descriptions.Item label="Booking Reference">
              <Text strong>{booking.bookingReference}</Text>
            </Descriptions.Item>
            <Descriptions.Item label="Booking Date">
              {formatDate(booking.bookingDate)}
            </Descriptions.Item>
            <Descriptions.Item label="Booking Status">
              <Tag
                color={
                  booking.bookingStatus === "confirmed" ? "green" : "orange"
                }
              >
                {booking.bookingStatus?.toUpperCase()}
              </Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Payment Status">
              <Tag
                color={booking.paymentStatus === "paid" ? "green" : "orange"}
              >
                {booking.paymentStatus?.toUpperCase()}
              </Tag>
            </Descriptions.Item>
          </Descriptions>
        </div>
      </Space>
    </div>
  );
};

export default PaymentSummary;

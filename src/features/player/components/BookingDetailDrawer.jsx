// src/features/player/components/BookingDetailDrawer.jsx
import {
  Drawer,
  Descriptions,
  Tag,
  Divider,
  List,
  Typography,
  Button,
  Space,
} from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const { Title, Text } = Typography;

const BookingDetailDrawer = ({ booking, open, onClose }) => {
  if (!booking) return null;

  const getStatusColor = (status) => {
    const colors = {
      pending: "orange",
      confirmed: "green",
      cancelled: "red",
      completed: "blue",
    };
    return colors[status?.toLowerCase()] || "default";
  };

  const getPaymentStatusColor = (status) => {
    const colors = {
      pending: "orange",
      paid: "green",
      completed: "green",
      failed: "red",
      refunded: "purple",
    };
    return colors[status?.toLowerCase()] || "default";
  };

  return (
    <Drawer
      title="Booking Details"
      placement="right"
      onClose={onClose}
      open={open}
      width={600}
    >
      <Title level={4}>Booking Information</Title>
      <Descriptions column={1} bordered>
        <Descriptions.Item label="Booking Reference">
          <Tag color="blue">{booking.bookingReference}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Booking ID">
          <Text code>{booking.bookingId}</Text>
        </Descriptions.Item>
        <Descriptions.Item label="Status">
          <Tag color={getStatusColor(booking.bookingStatus)}>
            {booking.bookingStatus}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Payment Status">
          <Tag color={getPaymentStatusColor(booking.paymentStatus)}>
            {booking.paymentStatus}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Booked On">
          {booking.bookingDate
            ? dayjs(booking.bookingDate).format("MMM DD, YYYY HH:mm")
            : "N/A"}
        </Descriptions.Item>
      </Descriptions>

      <Divider />

      <Title level={4}>Event Details</Title>
      <Descriptions column={1} bordered>
        <Descriptions.Item label="Event Name">
          {booking.event?.eventName || "N/A"}
        </Descriptions.Item>
        <Descriptions.Item label="Event Date">
          {booking.eventDates?.[0] || booking.event?.eventDates?.[0]
            ? dayjs(booking.eventDates?.[0] || booking.event?.eventDates?.[0]).format("MMM DD, YYYY")
            : "TBD"}
        </Descriptions.Item>
        <Descriptions.Item label="Time">
          {booking.eventStartTime || booking.event?.eventStartTime || "TBD"}
        </Descriptions.Item>
        <Descriptions.Item label="Venue">
          {booking.event?.location || "TBD"}
        </Descriptions.Item>
      </Descriptions>

      <Divider />

      <Title level={4}>Participants ({booking.participants?.length || 0})</Title>
      <List
        dataSource={booking.participants || []}
        renderItem={(participant) => (
          <List.Item>
            <List.Item.Meta
              title={participant.fullName || participant.name}
              description={
                <Space>
                  {participant.age && <span>{participant.age} years</span>}
                  {participant.gender && <Tag>{participant.gender}</Tag>}
                </Space>
              }
            />
          </List.Item>
        )}
      />

      <Divider />

      <Title level={4}>Payment Details</Title>
      <Descriptions column={1} bordered>
        <Descriptions.Item label="Entry Fee">
          ₹{(booking.event?.entryFee || 0).toLocaleString()} ×{" "}
          {booking.participants?.length || 0}
        </Descriptions.Item>
        <Descriptions.Item label="Total Amount">
          <Text strong style={{ fontSize: 16 }}>
            ₹{(booking.amountPaid || 0).toLocaleString()}
          </Text>
        </Descriptions.Item>
      </Descriptions>

      {booking.paymentStatus?.toLowerCase() === "paid" && (
        <div style={{ marginTop: 24 }}>
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            block
            onClick={() => {
              // Print receipt functionality
              window.print();
            }}
          >
            Print Receipt
          </Button>
        </div>
      )}
    </Drawer>
  );
};

export default BookingDetailDrawer;

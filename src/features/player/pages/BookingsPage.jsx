// src/features/player/pages/BookingsPage.jsx
import { Table, Button, Tag, Space, Popconfirm, message } from "antd";
import {
  EyeOutlined,
  CloseCircleOutlined,
  DownloadOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import PageHeader from "../../../components/shared/PageHeader";
import BookingDetailDrawer from "../components/BookingDetailDrawer";
import useBookings from "../hooks/useBookings";
import dayjs from "dayjs";
import EmptyState from "../../../components/shared/EmptyState";

const BookingsPage = () => {
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { bookings, isLoading, cancelBooking } = useBookings();

  const handleViewDetails = (booking) => {
    setSelectedBooking(booking);
    setDrawerOpen(true);
  };

  const handleCancelBooking = (bookingId) => {
    cancelBooking.mutate(
      { id: bookingId, reason: "User cancellation" },
      {
        onSuccess: () => {
          message.success("Booking cancelled successfully");
        },
      }
    );
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "orange",
      confirmed: "green",
      cancelled: "red",
      completed: "blue",
    };
    return colors[status] || "default";
  };

  const getPaymentStatusColor = (status) => {
    const colors = {
      pending: "orange",
      paid: "green",
      completed: "green",
      failed: "red",
      refunded: "purple",
    };
    return colors[status] || "default";
  };

  const columns = [
    {
      title: "Reference",
      dataIndex: "bookingReference",
      key: "bookingReference",
      render: (text) => <Tag color="blue">{text}</Tag>,
    },
    {
      title: "Event",
      dataIndex: ["event", "eventName"],
      key: "event",
      render: (text, record) => {
        // eventDates is at the top level (from formatBookingResponse), not under event
        const eventDate = record.eventDates?.[0] || record.event?.eventDates?.[0];
        return (
          <div>
            <div style={{ fontWeight: 500 }}>{text || "N/A"}</div>
            <div style={{ fontSize: 12, color: "#999" }}>
              {eventDate ? dayjs(eventDate).format("MMM DD, YYYY") : "TBD"}
            </div>
          </div>
        );
      },
    },
    {
      title: "Participants",
      dataIndex: "participants",
      key: "participants",
      render: (participants) => participants?.length || 0,
    },
    {
      title: "Amount",
      dataIndex: "amountPaid",
      key: "amountPaid",
      render: (amount) => `₹${(amount || 0).toLocaleString()}`,
    },
    {
      title: "Booking Status",
      dataIndex: "bookingStatus",
      key: "bookingStatus",
      render: (status) => (
        <Tag color={getStatusColor(status?.toLowerCase())}>{status}</Tag>
      ),
    },
    {
      title: "Payment",
      dataIndex: "paymentStatus",
      key: "paymentStatus",
      render: (status) => (
        <Tag color={getPaymentStatusColor(status?.toLowerCase())}>{status}</Tag>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            icon={<EyeOutlined />}
            onClick={() => handleViewDetails(record)}
          >
            View
          </Button>
          {record.bookingStatus === "CONFIRMED" &&
            record.paymentStatus === "PAID" && (
              <Popconfirm
                title="Cancel Booking"
                description="Are you sure you want to cancel this booking?"
                onConfirm={() => handleCancelBooking(record.bookingId)}
                okText="Yes"
                cancelText="No"
              >
                <Button danger size="small" icon={<CloseCircleOutlined />}>
                  Cancel
                </Button>
              </Popconfirm>
            )}
        </Space>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="My Bookings"
        subtitle="View and manage your tournament registrations"
      />

      {isLoading ? (
        <Table
          columns={columns}
          dataSource={[]}
          loading={true}
          rowKey="bookingId"
        />
      ) : bookings.length === 0 ? (
        <EmptyState
          description="No bookings found"
          actionText="Browse Tournaments"
          onAction={() => (window.location.href = "/events")}
        />
      ) : (
        <Table
          columns={columns}
          dataSource={bookings}
          loading={false}
          rowKey="bookingId"
          pagination={{
            pageSize: 10,
            showTotal: (total) => `Total ${total} bookings`,
          }}
        />
      )}

      <BookingDetailDrawer
        booking={selectedBooking}
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false);
          setSelectedBooking(null);
        }}
      />
    </>
  );
};

export default BookingsPage;

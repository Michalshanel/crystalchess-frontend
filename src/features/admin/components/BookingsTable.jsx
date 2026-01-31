// src/features/admin/components/BookingsTable.jsx
import { Table, Tag, Space, Button, Tooltip } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

const BookingsTable = ({ data, loading, pagination, onChange, onRefresh }) => {
  const navigate = useNavigate();

  // Status color mapping
  const getBookingStatusColor = (status) => {
    const colors = {
      PENDING: "orange",
      CONFIRMED: "green",
      CANCELLED: "red",
      COMPLETED: "blue",
    };
    return colors[status] || "default";
  };

  const getPaymentStatusColor = (status) => {
    const colors = {
      PENDING: "orange",
      PAID: "green",
      FAILED: "red",
      REFUNDED: "purple",
    };
    return colors[status] || "default";
  };

  const columns = [
    {
      title: "Booking Ref",
      dataIndex: "bookingReference",
      key: "bookingReference",
      width: 150,
      render: (text) => (
        <span style={{ fontFamily: "monospace", fontWeight: 500 }}>{text}</span>
      ),
    },
    {
      title: "User",
      dataIndex: "user",
      key: "user",
      width: 200,
      render: (user) => (
        <div>
          <div style={{ fontWeight: 500 }}>{user?.fullName || "N/A"}</div>
          <div style={{ fontSize: 12, color: "#999" }}>{user?.email}</div>
        </div>
      ),
    },
    {
      title: "Event",
      dataIndex: "event",
      key: "event",
      width: 200,
      ellipsis: true,
      render: (event) => event?.eventName || "N/A",
    },
    {
      title: "Participants",
      dataIndex: "participants",
      key: "participants",
      width: 100,
      align: "center",
      render: (participants) => participants?.length || 0,
    },
    {
      title: "Amount",
      dataIndex: "amountPaid",
      key: "amount",
      width: 100,
      render: (amount) => `₹${Number(amount || 0).toLocaleString()}`,
    },
    {
      title: "Booking Status",
      dataIndex: "bookingStatus",
      key: "bookingStatus",
      width: 130,
      render: (status) => (
        <Tag color={getBookingStatusColor(status)}>
          {status?.replace(/_/g, " ")}
        </Tag>
      ),
    },
    {
      title: "Payment Status",
      dataIndex: "paymentStatus",
      key: "paymentStatus",
      width: 130,
      render: (status) => (
        <Tag color={getPaymentStatusColor(status)}>
          {status?.replace(/_/g, " ")}
        </Tag>
      ),
    },
    {
      title: "Booking Date",
      dataIndex: "bookingDate",
      key: "bookingDate",
      width: 120,
      render: (date) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      fixed: "right",
      render: (_, record) => (
        <Space>
          <Tooltip title="View Event">
            <Button
              size="small"
              icon={<EyeOutlined />}
              onClick={() => navigate(`/events/${record.event?.eventId}`)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={data}
      loading={loading}
      rowKey="bookingId"
      pagination={{
        ...pagination,
        showSizeChanger: true,
        showTotal: (total) => `Total ${total} bookings`,
        pageSizeOptions: ["10", "20", "50", "100"],
      }}
      onChange={onChange}
      scroll={{ x: 1200 }}
      size="middle"
    />
  );
};

export default BookingsTable;

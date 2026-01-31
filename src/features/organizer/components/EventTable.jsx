// src/features/organizer/components/EventTable.jsx
import { Table, Button, Tag, Space, Dropdown } from "antd";
import { EyeOutlined, EditOutlined, MoreOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

const EventTable = ({ events, loading }) => {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    const colors = {
      UPCOMING: "blue",
      IN_PROGRESS: "green",
      COMPLETED: "default",
      CANCELLED: "red",
    };
    return colors[status] || "default";
  };

  const menuItems = (record) => [
    {
      key: "view",
      label: "View Details",
      onClick: () => navigate(`/events/${record.eventId}`),
    },
    {
      key: "participants",
      label: "View Participants",
      onClick: () => navigate(`/organizer/events/${record.eventId}/participants`),
    },
    {
      key: "edit",
      label: "Request Edit",
      onClick: () => navigate(`/organizer/events/${record.eventId}/edit`),
    },
  ];

  const columns = [
    {
      title: "Event Name",
      dataIndex: "eventName",
      key: "eventName",
      render: (text, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{text}</div>
          <div style={{ fontSize: 12, color: "#999" }}>{record.eventType || "General"}</div>
        </div>
      ),
    },
    {
      title: "Date",
      dataIndex: "eventDates",
      key: "eventDates",
      render: (dates) => {
        if (Array.isArray(dates) && dates.length > 0) {
          return dayjs(dates[0]).format("MMM DD, YYYY");
        }
        return "-";
      },
    },
    {
      title: "Venue",
      dataIndex: "location",
      key: "location",
      ellipsis: true,
    },
    {
      title: "Status",
      dataIndex: "eventStatus",
      key: "eventStatus",
      render: (status) => (
        <Tag color={getStatusColor(status)}>{status}</Tag>
      ),
    },
    {
      title: "Bookings",
      key: "bookings",
      render: (_, record) => (
        <span>
          {record.confirmedBookings || record.currentBookings || 0}/{record.maxCapacity || "∞"}
        </span>
      ),
    },
    {
      title: "Revenue",
      key: "revenue",
      render: (_, record) => {
        // Use actual confirmed revenue from backend (from confirmed & paid bookings)
        const revenue = record.confirmedRevenue || 0;
        return `₹${revenue.toLocaleString()}`;
      },
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            icon={<EyeOutlined />}
            onClick={() =>
              navigate(`/organizer/events/${record.eventId}/participants`)
            }
          >
            View
          </Button>
          <Dropdown menu={{ items: menuItems(record) }} trigger={["click"]}>
            <Button size="small" icon={<MoreOutlined />} />
          </Dropdown>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={events}
      loading={loading}
      rowKey="eventId"
      pagination={{
        pageSize: 10,
        showTotal: (total) => `Total ${total} events`,
      }}
    />
  );
};

export default EventTable;

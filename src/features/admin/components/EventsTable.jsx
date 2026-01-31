// src/features/admin/components/EventsTable.jsx
import { Table, Button, Tag, Space, Popconfirm, Tooltip } from "antd";
import { EyeOutlined, DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

const EventsTable = ({
  events,
  loading,
  pagination,
  onChange,
  onRefresh,
  onDeleteEvent,
  onEditEvent,
}) => {
  const navigate = useNavigate();

  // Status color mapping
  const getStatusColor = (status) => {
    const colors = {
      UPCOMING: "blue",
      IN_PROGRESS: "green",
      COMPLETED: "default",
      CANCELLED: "red",
    };
    return colors[status] || "default";
  };

  // Event type color mapping
  const getEventTypeColor = (type) => {
    const colors = {
      FIDE_RATED: "orange",
      STATE_LEVEL: "purple",
      DISTRICT_LEVEL: "blue",
      INTER_SCHOOL_LEVEL: "cyan",
      COLLEGE_LEVEL: "magenta",
    };
    return colors[type] || "default";
  };

  // Event type display
  const formatEventType = (type) => {
    return type?.replace(/_/g, " ");
  };

  // Parse event dates
  const getEventDate = (eventDates, eventStartTime) => {
    try {
      if (Array.isArray(eventDates) && eventDates.length > 0) {
        return dayjs(eventDates[0]).format("MMM DD, YYYY");
      }
      return "N/A";
    } catch {
      return "N/A";
    }
  };

  const columns = [
    {
      title: "Event Name",
      dataIndex: "eventName",
      key: "eventName",
      width: 250,
      render: (text, record) => (
        <div>
          <div style={{ fontWeight: 500, marginBottom: 4 }}>{text}</div>
          <div style={{ fontSize: 12, color: "#999" }}>
            By: {record.organizer?.fullName || "Unknown"}
          </div>
          {record.isOnline && (
            <Tag color="cyan" style={{ marginTop: 4 }}>
              Online
            </Tag>
          )}
        </div>
      ),
    },
    {
      title: "Date",
      dataIndex: "eventDates",
      key: "date",
      width: 120,
      render: (eventDates, record) =>
        getEventDate(eventDates, record.eventStartTime),
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
      width: 150,
      ellipsis: true,
    },
    {
      title: "Status",
      dataIndex: "eventStatus",
      key: "status",
      width: 120,
      render: (status) => (
        <Tag color={getStatusColor(status)}>{status?.replace(/_/g, " ")}</Tag>
      ),
    },
    {
      title: "Type",
      dataIndex: "eventType",
      key: "type",
      width: 150,
      render: (type) =>
        type ? (
          <Tag color={getEventTypeColor(type)}>{formatEventType(type)}</Tag>
        ) : (
          "-"
        ),
    },
    {
      title: "Participants",
      key: "participants",
      width: 120,
      align: "center",
      render: (_, record) => (
        <span>
          {record.currentBookings || 0}
          {record.maxCapacity ? `/${record.maxCapacity}` : ""}
        </span>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 250,
      fixed: "right",
      render: (_, record) => (
        <Space size="small">
          <Tooltip title="View Details">
            <Button
              size="small"
              icon={<EyeOutlined />}
              onClick={() => navigate(`/events/${record.eventId}`)}
            >
              View
            </Button>
          </Tooltip>
          <Tooltip title="Edit Event">
            <Button
              size="small"
              icon={<EditOutlined />}
              onClick={() => onEditEvent && onEditEvent(record)}
            >
              Edit
            </Button>
          </Tooltip>
          <Popconfirm
            title="Delete Event"
            description={
              <>
                <p>Are you sure you want to delete this event?</p>
                {record.currentBookings > 0 && (
                  <p style={{ color: "red", marginTop: 8 }}>
                    Warning: This event has {record.currentBookings} bookings!
                  </p>
                )}
              </>
            }
            onConfirm={() => {
              if (onDeleteEvent) {
                onDeleteEvent(record.eventId);
              }
            }}
            okText="Yes, Delete"
            cancelText="Cancel"
            okButtonProps={{ danger: true }}
          >
            <Button danger size="small" icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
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
        ...pagination,
        showSizeChanger: true,
        showTotal: (total) => `Total ${total} events`,
        pageSizeOptions: ["10", "20", "50", "100"],
      }}
      onChange={onChange}
      scroll={{ x: 1100 }}
      size="middle"
    />
  );
};

export default EventsTable;

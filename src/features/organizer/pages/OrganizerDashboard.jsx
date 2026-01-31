// src/features/organizer/pages/OrganizerDashboard.jsx
import { Row, Col, Card, Button, Typography, Space, Table, Tag } from "antd";
import {
  PlusOutlined,
  CalendarOutlined,
  TeamOutlined,
  EyeOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import EventStatsCards from "../components/EventStatsCards";
import useOrganizerEvents from "../hooks/useOrganizerEvents";
import dayjs from "dayjs";

const { Title, Text } = Typography;

const OrganizerDashboard = () => {
  const navigate = useNavigate();
  const { events, stats, isLoading } = useOrganizerEvents({ limit: 5 });

  const quickActions = [
    {
      title: "Create New Event",
      description: "Set up a new chess tournament",
      icon: <PlusOutlined style={{ fontSize: 32, color: "#1890ff" }} />,
      action: () => navigate("/organizer/create-event"),
      buttonText: "Create",
    },
    {
      title: "My Events",
      description: "View and manage all your events",
      icon: <CalendarOutlined style={{ fontSize: 32, color: "#52c41a" }} />,
      action: () => navigate("/organizer/my-events"),
      buttonText: "View All",
    },
    {
      title: "Edit Requests",
      description: "Review pending edit requests",
      icon: <TeamOutlined style={{ fontSize: 32, color: "#faad14" }} />,
      action: () => navigate("/organizer/edit-requests"),
      buttonText: "Review",
    },
  ];

  const getStatusColor = (status) => {
    const colors = {
      upcoming: "blue",
      in_progress: "green",
      completed: "default",
      cancelled: "red",
    };
    return colors[status?.toLowerCase()] || "default";
  };

  const columns = [
    {
      title: "Event",
      dataIndex: "eventName",
      key: "eventName",
      render: (text, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{text || "N/A"}</div>
          <Text type="secondary" style={{ fontSize: 12 }}>
            {record.eventDates?.[0]
              ? dayjs(record.eventDates[0]).format("MMM DD, YYYY")
              : "TBD"}
          </Text>
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "eventStatus",
      key: "eventStatus",
      render: (status) => (
        <Tag color={getStatusColor(status)}>
          {status?.replace("_", " ")}
        </Tag>
      ),
    },
    {
      title: "Registrations",
      key: "registrations",
      render: (_, record) => (
        <span>
          {record.currentBookings || 0}
          {record.maxCapacity ? `/${record.maxCapacity}` : ""}
        </span>
      ),
    },
    {
      title: "Entry Fee",
      dataIndex: "entryFee",
      key: "entryFee",
      render: (fee) => `₹${(fee || 0).toLocaleString()}`,
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Button
          size="small"
          icon={<EyeOutlined />}
          onClick={() =>
            navigate(`/organizer/events/${record.eventId}/participants`)
          }
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Organizer Dashboard"
        subtitle="Manage your tournaments and track performance"
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate("/organizer/create-event")}
          >
            Create Event
          </Button>
        }
      />

      <EventStatsCards stats={stats} />

      <Row gutter={[24, 24]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={8}>
          <Card title="Quick Actions">
            <Space direction="vertical" style={{ width: "100%" }} size="middle">
              {quickActions.map((action, index) => (
                <Card
                  key={index}
                  hoverable
                  size="small"
                  onClick={action.action}
                  style={{ cursor: "pointer" }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 16 }}
                  >
                    <div>{action.icon}</div>
                    <div style={{ flex: 1 }}>
                      <Title level={5} style={{ margin: 0 }}>
                        {action.title}
                      </Title>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {action.description}
                      </Text>
                    </div>
                  </div>
                </Card>
              ))}
            </Space>
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Card
            title="Recent Events"
            extra={
              <Button
                type="link"
                onClick={() => navigate("/organizer/my-events")}
              >
                View All
              </Button>
            }
          >
            <Table
              columns={columns}
              dataSource={events}
              loading={isLoading}
              rowKey="eventId"
              pagination={false}
              locale={{ emptyText: "No events yet. Create your first event!" }}
            />
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default OrganizerDashboard;

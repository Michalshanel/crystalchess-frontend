// src/features/home/components/UpcomingEventsSection.jsx
import { useState } from "react";
import { Row, Col, Button, Spin, List, Tag, Typography, Empty } from "antd";
import {
  CalendarOutlined,
  EnvironmentOutlined,
  TrophyOutlined,
  UserOutlined,
  DownOutlined,
  UpOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import eventService from "../../../api/services/event.service";
import EventCard from "../../events/components/EventCard";
import dayjs from "dayjs";

const { Text } = Typography;

const UpcomingEventsSection = () => {
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);

  // Fetch all upcoming events
  const { data, isLoading } = useQuery({
    queryKey: ["upcoming-events-home"],
    queryFn: () => eventService.getEvents({ eventStatus: "UPCOMING", limit: 50 }),
    staleTime: 60000,
  });

  // Extract events from response
  const allEvents = Array.isArray(data) ? data : (data?.data || []);
  const displayedEvents = showAll ? allEvents : allEvents.slice(0, 8);
  const hasMoreEvents = allEvents.length > 8;

  // Get status color for list view
  const getStatusColor = (status) => {
    const colors = {
      UPCOMING: "blue",
      IN_PROGRESS: "green",
      COMPLETED: "default",
      CANCELLED: "red",
    };
    return colors[status] || "default";
  };

  // Get event type color
  const getEventTypeColor = (type) => {
    const colors = {
      FIDE_RATED: "orange",
      STATE_LEVEL: "purple",
      DISTRICT_LEVEL: "blue",
      INTER_SCHOOL_LEVEL: "cyan",
      COLLEGE_LEVEL: "magenta",
    };
    return colors[type] || "blue";
  };

  // Get event image URL
  const getEventImage = (event) => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL?.replace("/api/v1", "") || "http://localhost:5001";
    // Use eventImageUrl if available (already formatted by backend)
    if (event.eventImageUrl) {
      return `${baseUrl}${event.eventImageUrl}`;
    }
    // Fallback to eventImage with path handling
    if (event.eventImage) {
      if (event.eventImage.startsWith("/uploads") || event.eventImage.startsWith("uploads")) {
        const imagePath = event.eventImage.startsWith("/") ? event.eventImage : `/${event.eventImage}`;
        return `${baseUrl}${imagePath}`;
      }
      return event.eventImage;
    }
    return "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=100&h=100&fit=crop";
  };

  // Format event date
  const getEventDate = (event) => {
    if (Array.isArray(event.eventDates) && event.eventDates.length > 0) {
      return dayjs(event.eventDates[0]).format("MMM DD, YYYY");
    }
    return "Date TBD";
  };

  if (isLoading) {
    return (
      <div style={{ textAlign: "center", padding: "80px 0" }}>
        <Spin size="large" />
        <div style={{ marginTop: 16, color: "#666" }}>Loading tournaments...</div>
      </div>
    );
  }

  if (allEvents.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "60px 0" }}>
        <Empty
          description="No upcoming events available"
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Button type="primary" onClick={() => navigate("/events")}>
            Browse All Events
          </Button>
        </Empty>
      </div>
    );
  }

  return (
    <div>
      {/* Card View (first 8 events) */}
      {!showAll && (
        <Row gutter={[24, 24]}>
          {displayedEvents.map((event) => (
            <Col
              xs={24}
              sm={12}
              md={8}
              lg={6}
              key={event.eventId}
              style={{ display: "flex" }}
            >
              <div style={{ width: "100%", minHeight: 420 }}>
                <EventCard event={event} />
              </div>
            </Col>
          ))}
        </Row>
      )}

      {/* List View (all events when showAll is true) */}
      {showAll && (
        <List
          itemLayout="horizontal"
          dataSource={allEvents}
          pagination={{
            pageSize: 10,
            showSizeChanger: false,
            showTotal: (total) => `Total ${total} events`,
            style: { marginTop: 24 },
          }}
          renderItem={(event) => (
            <List.Item
              style={{
                background: "#fff",
                padding: "20px 24px",
                marginBottom: 16,
                borderRadius: 12,
                border: "1px solid #e8e8e8",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              }}
              onClick={() => navigate(`/events/${event.eventId}`)}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)";
                e.currentTarget.style.borderColor = "#667eea";
                e.currentTarget.style.transform = "translateX(4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)";
                e.currentTarget.style.borderColor = "#e8e8e8";
                e.currentTarget.style.transform = "translateX(0)";
              }}
              actions={[
                <Button
                  type="primary"
                  key="view"
                  icon={<ArrowRightOutlined />}
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/events/${event.eventId}`);
                  }}
                  style={{
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    border: "none",
                    borderRadius: 8,
                    height: 40,
                    paddingInline: 24,
                  }}
                >
                  View Details
                </Button>,
              ]}
            >
              <List.Item.Meta
                avatar={
                  <div
                    style={{
                      width: 100,
                      height: 100,
                      borderRadius: 12,
                      overflow: "hidden",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  >
                    <img
                      src={getEventImage(event)}
                      alt={event.eventName}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                      onError={(e) => {
                        e.target.src = "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=100&h=100&fit=crop";
                      }}
                    />
                  </div>
                }
                title={
                  <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 18, fontWeight: 700, color: "#1a1a2e" }}>
                      {event.eventName}
                    </span>
                    <Tag
                      color={getStatusColor(event.eventStatus)}
                      style={{ borderRadius: 12 }}
                    >
                      {event.eventStatus?.replace(/_/g, " ")}
                    </Tag>
                    {event.eventType && (
                      <Tag
                        color={getEventTypeColor(event.eventType)}
                        style={{ borderRadius: 12 }}
                      >
                        {event.eventType.replace(/_/g, " ")}
                      </Tag>
                    )}
                  </div>
                }
                description={
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: 12 }}>
                    <span style={{ display: "flex", alignItems: "center", color: "#666" }}>
                      <CalendarOutlined style={{ marginRight: 8, color: "#1890ff" }} />
                      {getEventDate(event)}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", color: "#666" }}>
                      <EnvironmentOutlined style={{ marginRight: 8, color: "#52c41a" }} />
                      {event.location || "TBD"}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", color: "#faad14", fontWeight: 600 }}>
                      <TrophyOutlined style={{ marginRight: 8 }} />
                      Prize: ₹{event.prize || "0"}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", color: "#722ed1" }}>
                      <UserOutlined style={{ marginRight: 8 }} />
                      {event.currentBookings || 0}/{event.maxCapacity || "∞"} Registered
                    </span>
                  </div>
                }
              />
            </List.Item>
          )}
        />
      )}

      {/* Action Buttons */}
      <div style={{ textAlign: "center", marginTop: 40 }}>
        {/* Show More / Show Less Button */}
        {hasMoreEvents && (
          <Button
            type="default"
            size="large"
            icon={showAll ? <UpOutlined /> : <DownOutlined />}
            onClick={() => setShowAll(!showAll)}
            style={{
              minWidth: 220,
              height: 50,
              borderRadius: 25,
              fontWeight: 600,
              marginRight: 16,
              borderColor: "#667eea",
              color: "#667eea",
            }}
          >
            {showAll ? "Show Less" : `Show More (${allEvents.length - 8} more)`}
          </Button>
        )}

        {/* Browse All Events Button */}
        <Button
          type="primary"
          size="large"
          icon={<ArrowRightOutlined />}
          onClick={() => navigate("/events")}
          style={{
            minWidth: 220,
            height: 50,
            borderRadius: 25,
            fontWeight: 600,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            border: "none",
            boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
          }}
        >
          Browse All Tournaments
        </Button>
      </div>
    </div>
  );
};

export default UpcomingEventsSection;

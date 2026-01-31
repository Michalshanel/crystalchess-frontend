// src/features/events/pages/EventsListPage.jsx
import { Layout, Typography, Row, Col, List, Tag, Button, Spin } from "antd";
import {
  CalendarOutlined,
  EnvironmentOutlined,
  TrophyOutlined,
  UserOutlined,
  ClockCircleOutlined,
  ArrowRightOutlined,
  SearchOutlined,
  FireOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import EventFilters from "../components/EventFilters";
import EventSearchBar from "../components/EventSearchBar";
import useEvents from "../hooks/useEvents";
import EmptyState from "../../../components/shared/EmptyState";
import dayjs from "dayjs";

const { Content, Footer } = Layout;
const { Title, Text } = Typography;

const EventsListPage = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    page: 1,
    limit: 10,
    search: "",
    category: "",
    status: "",
    sortBy: "startDate",
  });

  const { data, isLoading } = useEvents(filters);
  const events = Array.isArray(data) ? data : (data?.data || []);
  const totalEvents = data?.pagination?.totalItems || events.length;

  const handleSearch = (searchTerm) => {
    setFilters({ ...filters, search: searchTerm, page: 1 });
  };

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters, page: 1 });
  };

  const handlePageChange = (page) => {
    setFilters({ ...filters, page });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Get status color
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
    if (event.eventImageUrl) {
      return `${baseUrl}${event.eventImageUrl}`;
    }
    if (event.eventImage) {
      if (event.eventImage.startsWith("/uploads") || event.eventImage.startsWith("uploads")) {
        const imagePath = event.eventImage.startsWith("/") ? event.eventImage : `/${event.eventImage}`;
        return `${baseUrl}${imagePath}`;
      }
      return event.eventImage;
    }
    return "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=120&h=120&fit=crop";
  };

  // Format event date with day name
  const getEventDate = (event) => {
    if (Array.isArray(event.eventDates) && event.eventDates.length > 0) {
      return dayjs(event.eventDates[0]).format("ddd, MMM DD, YYYY");
    }
    return "Date TBD";
  };

  // Format event time
  const getEventTime = (event) => {
    if (event.eventStartTime) {
      const formatTime = (timeStr) => {
        if (!timeStr) return null;
        const [hours, minutes] = timeStr.split(":");
        const hour = parseInt(hours, 10);
        const ampm = hour >= 12 ? "PM" : "AM";
        const hour12 = hour % 12 || 12;
        return `${hour12}:${minutes} ${ampm}`;
      };
      const startTime = formatTime(event.eventStartTime);
      if (event.eventEndTime) {
        const endTime = formatTime(event.eventEndTime);
        return `${startTime} - ${endTime}`;
      }
      return startTime;
    }
    return "Time TBD";
  };

  return (
    <Layout style={{ minHeight: "100vh", background: "#f8fafc" }}>
      <Content>
        {/* Hero Section */}
        <div
          style={{
            position: "relative",
            background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
            padding: "100px 24px 80px",
            overflow: "hidden",
          }}
        >
          {/* Animated gradient overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(45deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.15) 50%, rgba(236, 72, 153, 0.1) 100%)",
            }}
          />
          {/* Floating shapes */}
          <div
            style={{
              position: "absolute",
              top: "20%",
              left: "5%",
              width: 200,
              height: 200,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "10%",
              right: "10%",
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)",
              filter: "blur(60px)",
            }}
          />

          <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(99, 102, 241, 0.2)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(99, 102, 241, 0.3)",
                borderRadius: 50,
                padding: "8px 20px",
                marginBottom: 24,
              }}
            >
              <FireOutlined style={{ color: "#f59e0b" }} />
              <Text style={{ color: "#e2e8f0", fontSize: 14, fontWeight: 500 }}>
                Find Your Next Tournament
              </Text>
            </div>

            <Title
              level={1}
              style={{
                color: "#fff",
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 800,
                marginBottom: 16,
                background: "linear-gradient(135deg, #fff 0%, #e2e8f0 50%, #cbd5e1 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Browse Chess Tournaments
            </Title>
            <Text
              style={{
                color: "#94a3b8",
                fontSize: 18,
                display: "block",
                marginBottom: 32,
                maxWidth: 500,
                marginInline: "auto",
              }}
            >
              Discover tournaments across India, compete with the best, and elevate your chess journey
            </Text>
            <div style={{ maxWidth: 600, margin: "0 auto" }}>
              <EventSearchBar onSearch={handleSearch} />
            </div>
          </div>
        </div>

        <div style={{ maxWidth: 1400, margin: "-40px auto 60px", padding: "0 24px", position: "relative", zIndex: 2 }}>
          <Row gutter={[24, 24]}>
            <Col xs={24} lg={6}>
              <div
                style={{
                  background: "#fff",
                  borderRadius: 20,
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                  overflow: "hidden",
                }}
              >
                <EventFilters onFilterChange={handleFilterChange} />
              </div>
            </Col>

            <Col xs={24} lg={18}>
              {isLoading ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "100px 0",
                    background: "#fff",
                    borderRadius: 20,
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                  }}
                >
                  <Spin size="large" tip="Loading tournaments..." />
                </div>
              ) : events.length === 0 ? (
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 20,
                    padding: 40,
                    boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                  }}
                >
                  <EmptyState
                    description="No tournaments found"
                    actionText="Clear Filters"
                    onAction={() =>
                      setFilters({
                        page: 1,
                        limit: 10,
                        search: "",
                        category: "",
                        status: "",
                        sortBy: "startDate",
                      })
                    }
                  />
                </div>
              ) : (
                <>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 24,
                      background: "#fff",
                      padding: "16px 24px",
                      borderRadius: 12,
                      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
                    }}
                  >
                    <Text style={{ color: "#64748b", fontSize: 15 }}>
                      Found <span style={{ color: "#6366f1", fontWeight: 700 }}>{totalEvents}</span> tournament{totalEvents !== 1 ? "s" : ""}
                    </Text>
                    <SearchOutlined style={{ color: "#94a3b8" }} />
                  </div>
                  <List
                    itemLayout="horizontal"
                    dataSource={events}
                    pagination={{
                      current: filters.page,
                      pageSize: filters.limit,
                      total: totalEvents,
                      onChange: handlePageChange,
                      showSizeChanger: false,
                      showTotal: (total, range) =>
                        `${range[0]}-${range[1]} of ${total} tournaments`,
                      style: { marginTop: 32, textAlign: "center" },
                    }}
                    renderItem={(event) => (
                      <List.Item
                        style={{
                          background: "#fff",
                          padding: "24px 28px",
                          marginBottom: 16,
                          borderRadius: 16,
                          border: "1px solid #e2e8f0",
                          cursor: "pointer",
                          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.04)",
                          position: "relative",
                          overflow: "hidden",
                        }}
                        onClick={() => navigate(`/events/${event.eventId}`)}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.boxShadow = "0 12px 32px rgba(99, 102, 241, 0.15)";
                          e.currentTarget.style.borderColor = "#6366f1";
                          e.currentTarget.style.transform = "translateY(-2px)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.04)";
                          e.currentTarget.style.borderColor = "#e2e8f0";
                          e.currentTarget.style.transform = "translateY(0)";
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
                              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                              border: "none",
                              borderRadius: 10,
                              height: 44,
                              paddingInline: 28,
                              fontWeight: 600,
                              boxShadow: "0 4px 15px rgba(99, 102, 241, 0.3)",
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
                                width: 110,
                                height: 110,
                                borderRadius: 14,
                                overflow: "hidden",
                                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                flexShrink: 0,
                              }}
                            >
                              <img
                                src={getEventImage(event)}
                                alt={event.eventName}
                                style={{
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  display: "block",
                                }}
                                onError={(e) => {
                                  e.target.src = "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=120&h=120&fit=crop";
                                }}
                              />
                            </div>
                          }
                          title={
                            <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                              <span style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>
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
                              <Tag color="purple" style={{ borderRadius: 12 }}>
                                {event.entryFee ? `₹${event.entryFee}` : "FREE"}
                              </Tag>
                            </div>
                          }
                          description={
                            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
                              {/* Date */}
                              <div style={{ display: "flex", alignItems: "center" }}>
                                <CalendarOutlined style={{ fontSize: 14, width: 20, color: "#6366f1" }} />
                                <Text style={{ marginLeft: 8, color: "#475569" }}>{getEventDate(event)}</Text>
                              </div>
                              {/* Time */}
                              <div style={{ display: "flex", alignItems: "center" }}>
                                <ClockCircleOutlined style={{ fontSize: 14, width: 20, color: "#8b5cf6" }} />
                                <Text style={{ marginLeft: 8, color: "#475569" }}>{getEventTime(event)}</Text>
                              </div>
                              {/* Location */}
                              <div style={{ display: "flex", alignItems: "center" }}>
                                <EnvironmentOutlined style={{ fontSize: 14, width: 20, color: "#10b981" }} />
                                <Text style={{ marginLeft: 8, color: "#475569" }}>{event.location || "TBD"}</Text>
                              </div>
                              {/* Prize & Participants */}
                              <div style={{ display: "flex", alignItems: "center", gap: 24, marginTop: 4 }}>
                                <div style={{ display: "flex", alignItems: "center" }}>
                                  <TrophyOutlined style={{ fontSize: 14, width: 20, color: "#f59e0b" }} />
                                  <Text style={{ marginLeft: 8, fontWeight: 600, color: "#f59e0b" }}>
                                    Prize: ₹{event.prize || "0"}
                                  </Text>
                                </div>
                                <div style={{ display: "flex", alignItems: "center" }}>
                                  <UserOutlined style={{ fontSize: 14, width: 20, color: "#ec4899" }} />
                                  <Text style={{ marginLeft: 8, color: "#475569" }}>
                                    {event.currentBookings || 0}/{event.maxCapacity || "∞"} Registered
                                  </Text>
                                </div>
                              </div>
                            </div>
                          }
                        />
                      </List.Item>
                    )}
                  />
                </>
              )}
            </Col>
          </Row>
        </div>
      </Content>

      <Footer
        style={{
          textAlign: "center",
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "#94a3b8",
          padding: "24px 50px",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
        }}
      >
        <Text style={{ color: "#94a3b8" }}>
          © {new Date().getFullYear()} CrystalChess. All rights reserved.
        </Text>
      </Footer>
    </Layout>
  );
};

export default EventsListPage;

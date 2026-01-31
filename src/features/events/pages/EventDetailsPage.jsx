// src/features/events/pages/EventDetailsPage.jsx
import {
  Layout,
  Typography,
  Row,
  Col,
  Card,
  Tag,
  Button,
  Descriptions,
  Divider,
  Spin,
  Result,
  message,
} from "antd";
import {
  CalendarOutlined,
  EnvironmentOutlined,
  TrophyOutlined,
  UserOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  ArrowLeftOutlined,
  TeamOutlined,
  GlobalOutlined,
  GiftOutlined,
} from "@ant-design/icons";
import { useParams, useNavigate } from "react-router-dom";
import useEventDetails from "../hooks/useEventDetails";
import dayjs from "dayjs";
import useAuthStore from "../../../store/authStore";

const { Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;

const EventDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuthStore();
  const { data: event, isLoading, error } = useEventDetails(id);

  // Get event image URL
  const getEventImage = () => {
    const baseUrl = import.meta.env.VITE_API_BASE_URL?.replace("/api/v1", "") || "http://localhost:5001";
    // Use eventImageUrl if available (already formatted by backend)
    if (event?.eventImageUrl) {
      return `${baseUrl}${event.eventImageUrl}`;
    }
    // Fallback to eventImage with path handling
    if (event?.eventImage) {
      if (event.eventImage.startsWith("/uploads") || event.eventImage.startsWith("uploads")) {
        const imagePath = event.eventImage.startsWith("/") ? event.eventImage : `/${event.eventImage}`;
        return `${baseUrl}${imagePath}`;
      }
      return event.eventImage;
    }
    return "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=1920&h=400&fit=crop";
  };

  // Get status color
  const getStatusColor = (status) => {
    const colors = {
      UPCOMING: "green",
      IN_PROGRESS: "blue",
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

  // Get event dates with day name
  const getEventDate = (index = 0) => {
    if (Array.isArray(event?.eventDates) && event.eventDates.length > index) {
      return dayjs(event.eventDates[index]).format("dddd, MMMM DD, YYYY");
    }
    return "TBD";
  };

  // Get formatted event time - handles various time formats from backend
  const getEventTime = () => {
    if (event?.eventStartTime) {
      const formatTime = (timeValue) => {
        if (!timeValue) return null;
        let hours, minutes;

        // Handle different formats
        if (typeof timeValue === 'string') {
          if (timeValue.includes('T')) {
            // ISO format: "1970-01-01T10:00:00.000Z"
            const date = new Date(timeValue);
            hours = date.getUTCHours();
            minutes = date.getUTCMinutes();
          } else if (timeValue.includes(':')) {
            // Simple format: "10:00" or "10:00:00"
            const parts = timeValue.split(':');
            hours = parseInt(parts[0], 10);
            minutes = parseInt(parts[1], 10);
          } else {
            return timeValue;
          }
        } else if (timeValue instanceof Date) {
          hours = timeValue.getHours();
          minutes = timeValue.getMinutes();
        } else {
          return String(timeValue);
        }

        const ampm = hours >= 12 ? "PM" : "AM";
        const hour12 = hours % 12 || 12;
        const mins = String(minutes).padStart(2, '0');
        return `${hour12}:${mins} ${ampm}`;
      };

      const startTime = formatTime(event.eventStartTime);
      if (event?.eventEndTime) {
        const endTime = formatTime(event.eventEndTime);
        return `${startTime} - ${endTime}`;
      }
      return startTime;
    }
    return "TBD";
  };

  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}
      >
        <Spin size="large" tip="Loading tournament details..." />
      </div>
    );
  }

  if (error || !event) {
    return (
      <Result
        status="404"
        title="Tournament Not Found"
        subTitle="The tournament you're looking for doesn't exist or has been removed."
        extra={
          <Button type="primary" onClick={() => navigate("/events")}>
            Browse Tournaments
          </Button>
        }
      />
    );
  }

  const spotsLeft = (event.maxCapacity || 0) - (event.currentBookings || 0);
  const canRegister =
    event.eventStatus === "UPCOMING" &&
    spotsLeft > 0;

  const handleRegister = () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: `/player/book-event/${id}` } });
    } else if (user?.userType?.toLowerCase() === "player") {
      navigate(`/player/book-event/${id}`);
    } else {
      // Organizers and admins cannot register for events
      message.warning("Only players can register for tournaments. Please login as a player.");
    }
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Content>
        {/* Hero Section */}
        <div
          style={{
            background: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${getEventImage()})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: "100px 24px 60px",
            color: "#fff",
          }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            {/* Back Button */}
            <Button
              type="text"
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate(-1)}
              style={{ color: "#fff", marginBottom: 24, paddingLeft: 0 }}
            >
              Back
            </Button>

            {/* Tags */}
            <div style={{ marginBottom: 16 }}>
              {event.eventType && (
                <Tag color={getEventTypeColor(event.eventType)} style={{ fontSize: 14, padding: "4px 12px" }}>
                  {event.eventType.replace(/_/g, " ")}
                </Tag>
              )}
              <Tag color={getStatusColor(event.eventStatus)} style={{ fontSize: 14, padding: "4px 12px" }}>
                {event.eventStatus?.replace(/_/g, " ")}
              </Tag>
            </div>

            {/* Title */}
            <Title level={1} style={{ color: "#fff", fontSize: 42, marginBottom: 16 }}>
              {event.eventName}
            </Title>

            {/* Organizer */}
            <Paragraph style={{ fontSize: 18, color: "rgba(255,255,255,0.85)" }}>
              Organized by {event.organizer?.fullName || "Unknown Organizer"}
            </Paragraph>
          </div>
        </div>

        {/* Content Section */}
        <div style={{ maxWidth: 1200, margin: "40px auto", padding: "0 24px" }}>
          <Row gutter={[24, 24]}>
            {/* Left Column */}
            <Col xs={24} lg={16}>
              {/* About Card */}
              <Card
                title="About Tournament"
                style={{ marginBottom: 24, borderRadius: 12 }}
                headStyle={{ fontSize: 18, fontWeight: 600 }}
              >
                <Paragraph style={{ fontSize: 16, whiteSpace: "pre-line", lineHeight: 1.8 }}>
                  {event.description || "No description available for this tournament."}
                </Paragraph>
              </Card>

              {/* Details Card */}
              <Card
                title="Tournament Details"
                style={{ borderRadius: 12 }}
                headStyle={{ fontSize: 18, fontWeight: 600 }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {/* Date */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(24, 144, 255, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <CalendarOutlined style={{ fontSize: 18, color: "#1890ff" }} />
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 13 }}>Event Date</Text>
                      <div style={{ fontSize: 15, fontWeight: 500, marginTop: 2 }}>
                        {getEventDate(0)}
                        {event.eventDates?.length > 1 && (
                          <div style={{ marginTop: 4 }}>to {getEventDate(event.eventDates.length - 1)}</div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Time */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(114, 46, 209, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <ClockCircleOutlined style={{ fontSize: 18, color: "#722ed1" }} />
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 13 }}>Time</Text>
                      <div style={{ fontSize: 15, fontWeight: 500, marginTop: 2 }}>{getEventTime()}</div>
                    </div>
                  </div>

                  {/* Location */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(82, 196, 26, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <EnvironmentOutlined style={{ fontSize: 18, color: "#52c41a" }} />
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 13 }}>Location</Text>
                      <div style={{ fontSize: 15, fontWeight: 500, marginTop: 2 }}>{event.location || "TBD"}</div>
                      {event.venueAddress && (
                        <div style={{ color: "#666", fontSize: 13, marginTop: 4 }}>{event.venueAddress}</div>
                      )}
                    </div>
                  </div>

                  {/* Prize Pool */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(250, 173, 20, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <TrophyOutlined style={{ fontSize: 18, color: "#faad14" }} />
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 13 }}>Prize Pool</Text>
                      <div style={{ fontSize: 18, fontWeight: 600, color: "#faad14", marginTop: 2 }}>₹{event.prize || "0"}</div>
                    </div>
                  </div>

                  {/* Participants */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(235, 47, 150, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <UserOutlined style={{ fontSize: 18, color: "#eb2f96" }} />
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 13 }}>Participants</Text>
                      <div style={{ fontSize: 15, fontWeight: 500, marginTop: 2 }}>{event.currentBookings || 0} / {event.maxCapacity || "Unlimited"}</div>
                    </div>
                  </div>

                  {/* Entry Fee */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(24, 144, 255, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Text style={{ fontSize: 16, fontWeight: 700, color: "#1890ff" }}>₹</Text>
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 13 }}>Entry Fee</Text>
                      <div style={{ fontSize: 18, fontWeight: 600, color: "#1890ff", marginTop: 2 }}>
                        {event.entryFee ? `₹${event.entryFee}` : "FREE"}
                        {!event.isOnline && event.entryFee > 0 && (
                          <Text type="secondary" style={{ fontSize: 13, fontWeight: 400, marginLeft: 8 }}>
                            (+₹10 platform fee)
                          </Text>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Event Mode */}
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: event.isOnline ? "rgba(24, 144, 255, 0.1)" : "rgba(82, 196, 26, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {event.isOnline ? (
                        <GlobalOutlined style={{ fontSize: 18, color: "#1890ff" }} />
                      ) : (
                        <EnvironmentOutlined style={{ fontSize: 18, color: "#52c41a" }} />
                      )}
                    </div>
                    <div>
                      <Text type="secondary" style={{ fontSize: 13 }}>Event Mode</Text>
                      <div style={{ marginTop: 4 }}>
                        <Tag color={event.isOnline ? "blue" : "green"} style={{ fontSize: 13, padding: "2px 10px" }}>
                          {event.isOnline ? "Online Event" : "Offline Event"}
                        </Tag>
                      </div>
                    </div>
                  </div>

                  {/* Government Student Concession */}
                  {event.govtConcessionType && event.govtConcessionValue > 0 && (
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(250, 140, 22, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <GiftOutlined style={{ fontSize: 18, color: "#fa8c16" }} />
                      </div>
                      <div>
                        <Text type="secondary" style={{ fontSize: 13 }}>Govt. Student Concession</Text>
                        <div style={{ marginTop: 4 }}>
                          <Tag color="orange" style={{ fontSize: 13, padding: "4px 12px" }}>
                            {event.govtConcessionType === "PERCENTAGE"
                              ? `${event.govtConcessionValue}% discount`
                              : `₹${event.govtConcessionValue} discount`}
                          </Tag>
                          <div style={{ marginTop: 4, fontSize: 12, color: "#666" }}>
                            Available for government school students
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Event Type */}
                  {event.eventType && (
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(250, 140, 22, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <TrophyOutlined style={{ fontSize: 18, color: "#fa8c16" }} />
                      </div>
                      <div>
                        <Text type="secondary" style={{ fontSize: 13 }}>Event Type</Text>
                        <div style={{ marginTop: 4 }}>
                          <Tag color={getEventTypeColor(event.eventType)} style={{ fontSize: 13, padding: "2px 10px" }}>
                            {event.eventType.replace(/_/g, " ")}
                          </Tag>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Categories */}
                  {event.categories && event.categories.length > 0 && (
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(13, 194, 194, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <TeamOutlined style={{ fontSize: 18, color: "#13c2c2" }} />
                      </div>
                      <div>
                        <Text type="secondary" style={{ fontSize: 13 }}>Age Categories</Text>
                        <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 8 }}>
                          {event.categories.map((category) => (
                            <Tag
                              key={category.categoryId}
                              color="cyan"
                              style={{ fontSize: 13, padding: "4px 12px", borderRadius: 16 }}
                            >
                              {category.categoryName}
                              {category.ageLimit && ` (Under ${category.ageLimit})`}
                            </Tag>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Rules Document */}
                {(event.rulesPdf || event.rulesPdfUrl) && (
                  <div style={{ marginTop: 24 }}>
                    <Button
                      icon={<FileTextOutlined />}
                      size="large"
                      onClick={() => {
                        const baseUrl = import.meta.env.VITE_API_BASE_URL?.replace("/api/v1", "") || "http://localhost:5001";
                        let pdfUrl;
                        if (event.rulesPdfUrl) {
                          pdfUrl = `${baseUrl}${event.rulesPdfUrl}`;
                        } else if (event.rulesPdf.startsWith("/uploads") || event.rulesPdf.startsWith("uploads")) {
                          const pdfPath = event.rulesPdf.startsWith("/") ? event.rulesPdf : `/${event.rulesPdf}`;
                          pdfUrl = `${baseUrl}${pdfPath}`;
                        } else {
                          pdfUrl = event.rulesPdf;
                        }
                        window.open(pdfUrl, "_blank");
                      }}
                    >
                      Download Rules & Regulations
                    </Button>
                  </div>
                )}

                {/* Rules Text */}
                {event.rulesText && (
                  <div style={{ marginTop: 24 }}>
                    <Title level={5}>Rules & Regulations</Title>
                    <Paragraph style={{ whiteSpace: "pre-line" }}>
                      {event.rulesText}
                    </Paragraph>
                  </div>
                )}

                {/* Google Map Link */}
                {event.googleMapLink && (
                  <div style={{ marginTop: 24 }}>
                    <Button
                      type="link"
                      icon={<EnvironmentOutlined />}
                      onClick={() => window.open(event.googleMapLink, "_blank")}
                      style={{ paddingLeft: 0 }}
                    >
                      View on Google Maps
                    </Button>
                  </div>
                )}
              </Card>
            </Col>

            {/* Right Column - Registration Card */}
            <Col xs={24} lg={8}>
              <Card style={{ position: "sticky", top: 24, borderRadius: 12 }}>
                {/* Entry Fee */}
                <div style={{ textAlign: "center", marginBottom: 24 }}>
                  <Title level={2} style={{ marginBottom: 8, color: "#1890ff" }}>
                    {event.entryFee ? `₹${event.entryFee}` : "FREE"}
                  </Title>
                  <Text type="secondary">Entry Fee</Text>
                </div>

                <Divider />

                {/* Quick Info */}
                <div style={{ marginBottom: 24, display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    {event.isOnline ? (
                      <GlobalOutlined style={{ fontSize: 16, width: 24, color: "#1890ff" }} />
                    ) : (
                      <EnvironmentOutlined style={{ fontSize: 16, width: 24, color: "#52c41a" }} />
                    )}
                    <Text strong style={{ marginLeft: 8, minWidth: 80 }}>Mode:</Text>
                    <Tag color={event.isOnline ? "blue" : "green"} style={{ margin: 0 }}>
                      {event.isOnline ? "Online" : "Offline"}
                    </Tag>
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <CalendarOutlined style={{ fontSize: 16, width: 24, color: "#1890ff" }} />
                    <Text strong style={{ marginLeft: 8, minWidth: 80 }}>Date:</Text>
                    <Text>{getEventDate(0)}</Text>
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <ClockCircleOutlined style={{ fontSize: 16, width: 24, color: "#722ed1" }} />
                    <Text strong style={{ marginLeft: 8, minWidth: 80 }}>Time:</Text>
                    <Text>{getEventTime()}</Text>
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <UserOutlined style={{ fontSize: 16, width: 24, color: "#eb2f96" }} />
                    <Text strong style={{ marginLeft: 8, minWidth: 80 }}>Spots Left:</Text>
                    <Text style={{ color: spotsLeft < 10 ? "#ff4d4f" : "#52c41a", fontWeight: 600 }}>
                      {event.maxCapacity ? spotsLeft : "Unlimited"}
                    </Text>
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <TrophyOutlined style={{ fontSize: 16, width: 24, color: "#faad14" }} />
                    <Text strong style={{ marginLeft: 8, minWidth: 80 }}>Prize:</Text>
                    <Text style={{ color: "#faad14", fontWeight: 600 }}>₹{event.prize || "0"}</Text>
                  </div>
                  {event.govtConcessionType && event.govtConcessionValue > 0 && (
                    <div style={{ display: "flex", alignItems: "center" }}>
                      <GiftOutlined style={{ fontSize: 16, width: 24, color: "#fa8c16" }} />
                      <Text strong style={{ marginLeft: 8, minWidth: 80 }}>Concession:</Text>
                      <Tag color="orange" style={{ margin: 0 }}>
                        {event.govtConcessionType === "PERCENTAGE"
                          ? `${event.govtConcessionValue}% off`
                          : `₹${event.govtConcessionValue} off`}
                      </Tag>
                    </div>
                  )}
                </div>

                {/* Register Button */}
                {canRegister ? (
                  <Button
                    type="primary"
                    size="large"
                    block
                    onClick={handleRegister}
                    style={{
                      height: 50,
                      fontSize: 16,
                      fontWeight: 600,
                      borderRadius: 8,
                      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      border: "none",
                    }}
                  >
                    Register Now
                  </Button>
                ) : (
                  <Button size="large" block disabled style={{ height: 50, borderRadius: 8 }}>
                    {event.eventStatus === "COMPLETED"
                      ? "Tournament Ended"
                      : event.eventStatus === "CANCELLED"
                      ? "Tournament Cancelled"
                      : spotsLeft <= 0
                      ? "Fully Booked"
                      : "Registration Closed"}
                  </Button>
                )}

                {!isAuthenticated && canRegister && (
                  <Text
                    type="secondary"
                    style={{
                      display: "block",
                      textAlign: "center",
                      marginTop: 12,
                    }}
                  >
                    Please <a onClick={() => navigate("/login")}>login</a> to register
                  </Text>
                )}
              </Card>
            </Col>
          </Row>
        </div>
      </Content>

      <Footer
        style={{ textAlign: "center", background: "#001529", color: "#fff", padding: "30px 24px" }}
      >
        <p style={{ margin: 0 }}>© {new Date().getFullYear()} CrystalChess. All rights reserved.</p>
      </Footer>
    </Layout>
  );
};

export default EventDetailsPage;

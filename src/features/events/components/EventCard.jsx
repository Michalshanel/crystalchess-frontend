// src/features/events/components/EventCard.jsx
import { Card, Button, Typography, Tooltip } from "antd";
import {
  CalendarOutlined,
  EnvironmentOutlined,
  TrophyOutlined,
  UserOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

const { Text } = Typography;

const EventCard = ({ event }) => {
  const navigate = useNavigate();

  const getStatusColor = (status) => {
    switch (status) {
      case "UPCOMING":
        return "#6366f1";
      case "IN_PROGRESS":
        return "#10b981";
      case "COMPLETED":
        return "#64748b";
      case "CANCELLED":
        return "#ef4444";
      default:
        return "#6366f1";
    }
  };

  const getStatusBgColor = (status) => {
    switch (status) {
      case "UPCOMING":
        return "rgba(99, 102, 241, 0.15)";
      case "IN_PROGRESS":
        return "rgba(16, 185, 129, 0.15)";
      case "COMPLETED":
        return "rgba(100, 116, 139, 0.15)";
      case "CANCELLED":
        return "rgba(239, 68, 68, 0.15)";
      default:
        return "rgba(99, 102, 241, 0.15)";
    }
  };

  const getEventTypeColor = (eventType) => {
    const colors = {
      FIDE_RATED: "#f59e0b",
      STATE_LEVEL: "#8b5cf6",
      DISTRICT_LEVEL: "#6366f1",
      INTER_SCHOOL_LEVEL: "#06b6d4",
      COLLEGE_LEVEL: "#ec4899",
    };
    return colors[eventType] || "#6366f1";
  };

  const getEventTypeGradient = (eventType) => {
    const gradients = {
      FIDE_RATED: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
      STATE_LEVEL: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)",
      DISTRICT_LEVEL: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
      INTER_SCHOOL_LEVEL: "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)",
      COLLEGE_LEVEL: "linear-gradient(135deg, #ec4899 0%, #db2777 100%)",
    };
    return gradients[eventType] || "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)";
  };

  // Get image URL
  const getEventImage = () => {
    // Use eventImageUrl if available (already formatted by backend)
    if (event.eventImageUrl) {
      return `${import.meta.env.VITE_API_BASE_URL?.replace("/api/v1", "") || "http://localhost:5001"}${event.eventImageUrl}`;
    }
    // Fallback to eventImage with path handling
    if (event.eventImage) {
      const baseUrl = import.meta.env.VITE_API_BASE_URL?.replace("/api/v1", "") || "http://localhost:5001";
      if (event.eventImage.startsWith("/uploads") || event.eventImage.startsWith("uploads")) {
        const imagePath = event.eventImage.startsWith("/") ? event.eventImage : `/${event.eventImage}`;
        return `${baseUrl}${imagePath}`;
      }
      return event.eventImage;
    }
    return "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400&h=250&fit=crop";
  };

  // Get first date from eventDates array with day name
  const getEventDate = () => {
    if (Array.isArray(event.eventDates) && event.eventDates.length > 0) {
      return dayjs(event.eventDates[0]).format("ddd, MMM DD, YYYY");
    }
    return "Date TBD";
  };

  // Get event timing - handles various time formats from backend
  const getEventTime = () => {
    if (event.eventStartTime) {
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
      if (event.eventEndTime) {
        const endTime = formatTime(event.eventEndTime);
        return `${startTime} - ${endTime}`;
      }
      return startTime;
    }
    return "Time TBD";
  };

  return (
    <Card
      hoverable
      style={{
        height: "100%",
        borderRadius: 20,
        overflow: "hidden",
        border: "1px solid #e2e8f0",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.06)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        display: "flex",
        flexDirection: "column",
        background: "#fff",
      }}
      styles={{
        body: {
          padding: 0,
          flex: 1,
          display: "flex",
          flexDirection: "column",
        },
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px)";
        e.currentTarget.style.boxShadow = "0 20px 40px rgba(99, 102, 241, 0.15)";
        e.currentTarget.style.borderColor = "#6366f1";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.06)";
        e.currentTarget.style.borderColor = "#e2e8f0";
      }}
    >
      {/* Image Section */}
      <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
        <img
          alt={event.eventName}
          src={getEventImage()}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.3s ease",
          }}
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=400&h=250&fit=crop";
          }}
        />
        {/* Gradient Overlay */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "50%",
            background: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)",
          }}
        />
        {/* Status Badge */}
        <div
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            background: getStatusBgColor(event.eventStatus),
            backdropFilter: "blur(8px)",
            padding: "4px 12px",
            borderRadius: 20,
            border: `1px solid ${getStatusColor(event.eventStatus)}`,
          }}
        >
          <Text
            style={{
              color: getStatusColor(event.eventStatus),
              fontSize: 11,
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            {event.eventStatus?.replace(/_/g, " ")}
          </Text>
        </div>
        {/* Event Type Badge */}
        {event.eventType && (
          <div
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              background: getEventTypeGradient(event.eventType),
              padding: "6px 12px",
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              gap: 4,
              boxShadow: `0 2px 8px ${getEventTypeColor(event.eventType)}66`,
            }}
          >
            <TrophyOutlined style={{ color: "#fff", fontSize: 11 }} />
            <Text style={{ color: "#fff", fontSize: 11, fontWeight: 700, letterSpacing: "0.3px" }}>
              {event.eventType.replace(/_/g, " ")}
            </Text>
          </div>
        )}
        {/* Entry Fee Badge */}
        <div
          style={{
            position: "absolute",
            bottom: 12,
            left: 12,
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(10px)",
            padding: "8px 16px",
            borderRadius: 50,
            boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          }}
        >
          <Text style={{ fontWeight: 700, fontSize: 14, color: "#6366f1" }}>
            {event.entryFee ? `₹${event.entryFee}` : "FREE"}
          </Text>
        </div>
      </div>

      {/* Content Section */}
      <div style={{ padding: "16px 20px", flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Event Name */}
        <Tooltip title={event.eventName}>
          <h3
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: "#1a1a2e",
              marginBottom: 12,
              lineHeight: 1.3,
              height: 42,
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
            }}
          >
            {event.eventName}
          </h3>
        </Tooltip>

        {/* Event Details - One by One */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
          {/* Date */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(99, 102, 241, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <CalendarOutlined style={{ fontSize: 13, color: "#6366f1" }} />
            </div>
            <Text style={{ fontSize: 13, marginLeft: 10, color: "#475569" }}>{getEventDate()}</Text>
          </div>

          {/* Time */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(139, 92, 246, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <ClockCircleOutlined style={{ fontSize: 13, color: "#8b5cf6" }} />
            </div>
            <Text style={{ fontSize: 13, marginLeft: 10, color: "#475569" }}>{getEventTime()}</Text>
          </div>

          {/* Location */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(16, 185, 129, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <EnvironmentOutlined style={{ fontSize: 13, color: "#10b981" }} />
            </div>
            <Tooltip title={event.location}>
              <Text
                style={{
                  fontSize: 13,
                  marginLeft: 10,
                  color: "#475569",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  flex: 1,
                }}
              >
                {event.location || "TBD"}
              </Text>
            </Tooltip>
          </div>

          {/* Prize */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(245, 158, 11, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <TrophyOutlined style={{ fontSize: 13, color: "#f59e0b" }} />
            </div>
            <Text style={{ fontSize: 13, marginLeft: 10, fontWeight: 600, color: "#f59e0b" }}>
              Prize: ₹{event.prize || "0"}
            </Text>
          </div>

          {/* Capacity */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(236, 72, 153, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <UserOutlined style={{ fontSize: 13, color: "#ec4899" }} />
            </div>
            <Text style={{ fontSize: 13, marginLeft: 10, color: "#475569" }}>
              {event.currentBookings || 0}/{event.maxCapacity || "∞"} Registered
            </Text>
          </div>
        </div>

        {/* Action Button */}
        <Button
          type="primary"
          block
          onClick={() => navigate(`/events/${event.eventId}`)}
          style={{
            marginTop: 20,
            height: 46,
            borderRadius: 12,
            fontWeight: 600,
            fontSize: 15,
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            border: "none",
            boxShadow: "0 8px 20px rgba(99, 102, 241, 0.35)",
            transition: "all 0.3s ease",
          }}
        >
          View Details
        </Button>
      </div>
    </Card>
  );
};

export default EventCard;

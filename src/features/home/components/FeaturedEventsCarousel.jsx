// src/features/home/components/FeaturedEventsCarousel.jsx
import { Card, Carousel, Tag, Button, Row, Col } from "antd";
import {
  CalendarOutlined,
  EnvironmentOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import eventService from "../../../api/services/event.service";
import dayjs from "dayjs";

const { Meta } = Card;

const FeaturedEventsCarousel = () => {
  const navigate = useNavigate();

  const { data: events = [], isLoading } = useQuery({
    queryKey: ["featured-events"],
    queryFn: eventService.getFeaturedEvents,
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!events || events.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: 40 }}>
        <p>No featured events available</p>
      </div>
    );
  }

  // Get image URL - handle both uploaded images and placeholder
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
    return "https://via.placeholder.com/600x400?text=Chess+Tournament";
  };

  // Get first date from eventDates array
  const getEventDate = (event) => {
    if (Array.isArray(event.eventDates) && event.eventDates.length > 0) {
      return dayjs(event.eventDates[0]).format("MMM DD, YYYY");
    }
    return "Date TBD";
  };

  return (
    <Carousel autoplay dots={{ className: "custom-dots" }}>
      {events.map((event) => (
        <div key={event.eventId}>
          <Row gutter={24} style={{ padding: "0 24px" }}>
            <Col xs={24} md={12}>
              <img
                src={getEventImage(event)}
                alt={event.eventName}
                style={{
                  width: "100%",
                  borderRadius: 8,
                  objectFit: "cover",
                  height: 400,
                }}
              />
            </Col>
            <Col xs={24} md={12}>
              <div style={{ padding: "40px 20px" }}>
                <Tag color="blue" style={{ marginBottom: 16 }}>
                  FEATURED
                </Tag>
                <h2 style={{ fontSize: 32, marginBottom: 16 }}>{event.eventName}</h2>
                <p style={{ fontSize: 16, color: "#666", marginBottom: 24 }}>
                  {event.description?.substring(0, 150)}...
                </p>
                <div style={{ marginBottom: 24 }}>
                  <div style={{ marginBottom: 12 }}>
                    <CalendarOutlined style={{ marginRight: 8 }} />
                    <span>{getEventDate(event)}</span>
                  </div>
                  <div style={{ marginBottom: 12 }}>
                    <EnvironmentOutlined style={{ marginRight: 8 }} />
                    <span>{event.location}</span>
                  </div>
                  <div>
                    <TrophyOutlined style={{ marginRight: 8 }} />
                    <span>
                      Prize Pool: ₹{event.prize || "0"}
                    </span>
                  </div>
                </div>
                <Button
                  type="primary"
                  size="large"
                  onClick={() => navigate(`/events/${event.eventId}`)}
                >
                  View Details
                </Button>
              </div>
            </Col>
          </Row>
        </div>
      ))}
    </Carousel>
  );
};

export default FeaturedEventsCarousel;

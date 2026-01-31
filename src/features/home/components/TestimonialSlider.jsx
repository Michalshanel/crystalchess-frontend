/* eslint-disable react/no-unescaped-entities */
// src/features/home/components/TestimonialSlider.jsx
import { Card, Avatar, Rate, Carousel } from "antd";
import { UserOutlined } from "@ant-design/icons";

const { Meta } = Card;

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Chess Player",
    rating: 5,
    comment:
      "CrystalChess has made tournament registration so easy! The platform is user-friendly and the support team is amazing.",
    avatar: null,
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Tournament Organizer",
    rating: 5,
    comment:
      "As an organizer, this platform has streamlined my entire workflow. Participant management has never been easier!",
    avatar: null,
  },
  {
    id: 3,
    name: "Amit Patel",
    role: "Parent",
    rating: 5,
    comment:
      "I can easily register my kids for tournaments and track their progress. Highly recommended for all chess parents!",
    avatar: null,
  },
  {
    id: 4,
    name: "Sneha Reddy",
    role: "Chess Coach",
    rating: 4,
    comment:
      "Great platform for managing multiple students. The booking system is efficient and reliable.",
    avatar: null,
  },
];

const TestimonialSlider = () => {
  return (
    <Carousel autoplay autoplaySpeed={5000} dots>
      {testimonials.map((testimonial) => (
        <div key={testimonial.id}>
          <Card
            style={{
              maxWidth: 700,
              margin: "0 auto",
              textAlign: "center",
              border: "none",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <Avatar
              size={80}
              icon={<UserOutlined />}
              src={testimonial.avatar}
              style={{ marginBottom: 16, backgroundColor: "#1890ff" }}
            />
            <Rate
              disabled
              defaultValue={testimonial.rating}
              style={{ marginBottom: 16 }}
            />
            <p
              style={{
                fontSize: 18,
                fontStyle: "italic",
                marginBottom: 24,
                color: "#666",
              }}
            >
              "{testimonial.comment}"
            </p>
            <Meta
              title={<span style={{ fontSize: 18 }}>{testimonial.name}</span>}
              description={testimonial.role}
            />
          </Card>
        </div>
      ))}
    </Carousel>
  );
};

export default TestimonialSlider;

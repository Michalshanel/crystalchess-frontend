// src/features/organizer/pages/EditEventPage.jsx
import { Card, Form, Input, Button, Spin, message, Alert } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import PageHeader from "../../../components/shared/PageHeader";
import eventService from "../../../api/services/event.service";
import dayjs from "dayjs";

const { TextArea } = Input;

const EditEventPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [form] = Form.useForm();

  // Fetch event details
  const { data: event, isLoading: loadingEvent } = useQuery({
    queryKey: ["event", id],
    queryFn: () => eventService.getEventById(id),
  });

  // Submit edit request mutation
  const submitMutation = useMutation({
    mutationFn: (data) => eventService.submitEditRequest(id, data),
    onSuccess: () => {
      message.success("Edit request submitted successfully!");
      queryClient.invalidateQueries({ queryKey: ["edit-requests"] });
      navigate("/organizer/edit-requests");
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to submit edit request"
      );
    },
  });

  const handleSubmit = (values) => {
    submitMutation.mutate(values);
  };

  if (loadingEvent) {
    return (
      <div style={{ textAlign: "center", padding: 50 }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <>
      <PageHeader
        title="Request Event Edit"
        subtitle={`Submit an edit request for: ${event?.eventName || "Event"}`}
        extra={
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate("/organizer/my-events")}
          >
            Back to My Events
          </Button>
        }
      />

      <Alert
        message="Edit Request Process"
        description="Organizers cannot directly edit events after creation. Please describe the changes you need, and an admin will review your request. Once approved, the changes will be applied to your event."
        type="info"
        showIcon
        style={{ marginBottom: 24 }}
      />

      <Card title="Event Details" style={{ marginBottom: 24 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <strong>Event Name:</strong> {event?.eventName || "N/A"}
          </div>
          <div>
            <strong>Status:</strong> {event?.eventStatus || "N/A"}
          </div>
          <div>
            <strong>Date:</strong>{" "}
            {event?.eventDates?.[0]
              ? dayjs(event.eventDates[0]).format("MMM DD, YYYY")
              : "TBD"}
          </div>
          <div>
            <strong>Location:</strong> {event?.location || "N/A"}
          </div>
          <div>
            <strong>Entry Fee:</strong> ₹{(event?.entryFee || 0).toLocaleString()}
          </div>
          <div>
            <strong>Max Capacity:</strong> {event?.maxCapacity || "Unlimited"}
          </div>
        </div>
      </Card>

      <Card title="Edit Request">
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="message"
            label="Describe the changes you need"
            rules={[
              { required: true, message: "Please describe the changes needed" },
              { min: 10, message: "Message must be at least 10 characters" },
              { max: 500, message: "Message must not exceed 500 characters" },
            ]}
          >
            <TextArea
              rows={6}
              placeholder="Please describe in detail what changes you need for this event. For example:
- Change event date from X to Y
- Update entry fee from ₹X to ₹Y
- Update venue/location
- Change max capacity
- Cancel the event (with reason)"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={submitMutation.isPending}
              size="large"
            >
              Submit Edit Request
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </>
  );
};

export default EditEventPage;

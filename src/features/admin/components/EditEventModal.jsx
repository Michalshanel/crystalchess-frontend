// src/features/admin/components/EditEventModal.jsx
import { Modal, Form, Input, InputNumber, Select, DatePicker, Switch, Radio, Divider, message } from "antd";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import adminService from "../../../api/services/admin.service";
import dayjs from "dayjs";

const { TextArea } = Input;
const { Option } = Select;

const EVENT_STATUS_OPTIONS = [
  { value: "UPCOMING", label: "Upcoming" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "COMPLETED", label: "Completed" },
  { value: "CANCELLED", label: "Cancelled" },
];

const EVENT_TYPE_OPTIONS = [
  { value: "FIDE_RATED", label: "FIDE Rated" },
  { value: "STATE_LEVEL", label: "State Level" },
  { value: "DISTRICT_LEVEL", label: "District Level" },
  { value: "INTER_SCHOOL_LEVEL", label: "Inter School Level" },
  { value: "COLLEGE_LEVEL", label: "College Level" },
];

const EditEventModal = ({ open, event, onClose }) => {
  const [form] = Form.useForm();
  const queryClient = useQueryClient();
  const [showConcession, setShowConcession] = useState(false);

  useEffect(() => {
    if (event && open) {
      const hasConcession = event.govtConcessionType && event.govtConcessionValue;
      setShowConcession(hasConcession);
      form.setFieldsValue({
        eventName: event.eventName,
        description: event.description,
        location: event.location,
        venueAddress: event.venueAddress,
        entryFee: event.entryFee,
        maxCapacity: event.maxCapacity,
        prize: event.prize,
        eventStatus: event.eventStatus,
        eventType: event.eventType,
        isOnline: event.isOnline,
        isFeatured: event.isFeatured,
        eventDate: event.eventDates?.[0] ? dayjs(event.eventDates[0]) : null,
        eventStartTime: event.eventStartTime,
        eventEndTime: event.eventEndTime,
        govtConcessionEnabled: hasConcession,
        govtConcessionType: event.govtConcessionType,
        govtConcessionValue: event.govtConcessionValue,
      });
    }
  }, [event, open, form]);

  const updateMutation = useMutation({
    mutationFn: (data) => adminService.updateEvent(event.eventId, data),
    onSuccess: () => {
      message.success("Event updated successfully");
      // Invalidate all admin events queries (the key is ["admin", "events", params])
      queryClient.invalidateQueries({ queryKey: ["admin", "events"] });
      // Also invalidate featured events for homepage
      queryClient.invalidateQueries({ queryKey: ["events", "featured"] });
      onClose();
    },
    onError: (error) => {
      message.error(error.response?.data?.message || "Failed to update event");
    },
  });

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();

      const updateData = {
        eventName: values.eventName,
        description: values.description,
        location: values.location,
        venueAddress: values.venueAddress,
        entryFee: values.entryFee,
        maxCapacity: values.maxCapacity,
        prize: values.prize,
        eventStatus: values.eventStatus,
        eventType: values.eventType,
        isOnline: values.isOnline,
        isFeatured: values.isFeatured,
      };

      // Handle event date
      if (values.eventDate) {
        updateData.eventDates = [values.eventDate.format("YYYY-MM-DD")];
      }

      // Handle times
      if (values.eventStartTime) {
        updateData.eventStartTime = values.eventStartTime;
      }
      if (values.eventEndTime) {
        updateData.eventEndTime = values.eventEndTime;
      }

      // Handle government concession
      if (values.govtConcessionEnabled && values.govtConcessionType && values.govtConcessionValue) {
        updateData.govtConcessionType = values.govtConcessionType;
        updateData.govtConcessionValue = parseFloat(values.govtConcessionValue);
      } else {
        updateData.govtConcessionType = null;
        updateData.govtConcessionValue = null;
      }

      updateMutation.mutate(updateData);
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  return (
    <Modal
      title={`Edit Event: ${event?.eventName || ""}`}
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      okText="Save Changes"
      confirmLoading={updateMutation.isPending}
      width={700}
      destroyOnClose
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item
          name="eventName"
          label="Event Name"
          rules={[{ required: true, message: "Event name is required" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="description" label="Description">
          <TextArea rows={3} />
        </Form.Item>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Form.Item
            name="eventStatus"
            label="Event Status"
            rules={[{ required: true }]}
          >
            <Select>
              {EVENT_STATUS_OPTIONS.map((opt) => (
                <Option key={opt.value} value={opt.value}>
                  {opt.label}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item name="eventType" label="Event Type">
            <Select allowClear>
              {EVENT_TYPE_OPTIONS.map((opt) => (
                <Option key={opt.value} value={opt.value}>
                  {opt.label}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Form.Item name="eventDate" label="Event Date">
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="location" label="Location">
            <Input />
          </Form.Item>
        </div>

        <Form.Item name="venueAddress" label="Venue Address">
          <Input />
        </Form.Item>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
          <Form.Item name="eventStartTime" label="Start Time">
            <Input placeholder="HH:MM" />
          </Form.Item>

          <Form.Item name="eventEndTime" label="End Time">
            <Input placeholder="HH:MM" />
          </Form.Item>

          <Form.Item name="entryFee" label="Entry Fee (₹)">
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Form.Item name="maxCapacity" label="Max Capacity">
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item name="prize" label="Prize Details">
            <Input />
          </Form.Item>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Form.Item name="isOnline" label="Online Event" valuePropName="checked">
            <Switch />
          </Form.Item>

          <Form.Item name="isFeatured" label="Featured Event" valuePropName="checked">
            <Switch />
          </Form.Item>
        </div>

        <Divider>Government Student Concession</Divider>

        <Form.Item
          name="govtConcessionEnabled"
          valuePropName="checked"
        >
          <Switch
            checkedChildren="Enabled"
            unCheckedChildren="Disabled"
            onChange={(checked) => setShowConcession(checked)}
          />
          <span style={{ marginLeft: 8 }}>Enable concession for government school students</span>
        </Form.Item>

        {showConcession && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <Form.Item
              name="govtConcessionType"
              label="Concession Type"
              rules={[{ required: showConcession, message: "Please select concession type" }]}
            >
              <Radio.Group>
                <Radio value="RUPEES">Fixed Amount (₹)</Radio>
                <Radio value="PERCENTAGE">Percentage (%)</Radio>
              </Radio.Group>
            </Form.Item>

            <Form.Item
              name="govtConcessionValue"
              label="Concession Value"
              rules={[{ required: showConcession, message: "Please enter concession value" }]}
            >
              <InputNumber
                min={0}
                max={form.getFieldValue("govtConcessionType") === "PERCENTAGE" ? 100 : undefined}
                style={{ width: "100%" }}
                placeholder="Enter discount value"
              />
            </Form.Item>
          </div>
        )}
      </Form>
    </Modal>
  );
};

export default EditEventModal;

// src/features/support/components/SupportTicketForm.jsx
import { Form, Input, Button, message } from "antd";
import { SendOutlined } from "@ant-design/icons";
import { useState } from "react";

const { TextArea } = Input;

const SupportTicketForm = () => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);

    try {
      // Send support ticket via email (using mailto as fallback)
      const subject = encodeURIComponent(values.subject);
      const body = encodeURIComponent(
        `From: ${values.email}\nPhone: ${values.phone || "Not provided"}\n\nMessage:\n${values.message}`
      );

      // Open email client with pre-filled details
      window.location.href = `mailto:support@crystalchess.com?subject=${subject}&body=${body}`;

      message.success(
        "Your email client has been opened. Please send the message to complete your support request."
      );
      form.resetFields();
    } catch (error) {
      message.error("Failed to open email client. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      autoComplete="off"
    >
      <Form.Item
        name="subject"
        label="Subject"
        rules={[
          { required: true, message: "Please enter subject" },
          { min: 5, message: "Subject must be at least 5 characters" },
        ]}
      >
        <Input placeholder="Brief description of your issue" size="large" />
      </Form.Item>

      <Form.Item
        name="email"
        label="Email Address"
        rules={[
          { required: true, message: "Please enter your email" },
          { type: "email", message: "Please enter valid email" },
        ]}
      >
        <Input placeholder="your.email@example.com" size="large" />
      </Form.Item>

      <Form.Item
        name="phone"
        label="Phone Number (Optional)"
        rules={[
          {
            pattern: /^[6-9]\d{9}$/,
            message: "Please enter valid 10-digit phone",
          },
        ]}
      >
        <Input placeholder="9876543210" size="large" maxLength={10} />
      </Form.Item>

      <Form.Item
        name="message"
        label="Message"
        rules={[
          { required: true, message: "Please enter your message" },
          { min: 20, message: "Message must be at least 20 characters" },
        ]}
      >
        <TextArea
          rows={6}
          placeholder="Describe your issue or query in detail..."
          maxLength={1000}
          showCount
        />
      </Form.Item>

      <Form.Item>
        <Button
          type="primary"
          htmlType="submit"
          icon={<SendOutlined />}
          loading={loading}
          size="large"
          block
        >
          Send Message
        </Button>
      </Form.Item>
    </Form>
  );
};

export default SupportTicketForm;

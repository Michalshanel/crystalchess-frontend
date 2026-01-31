// src/features/enrollments/components/EnrollmentStepsForm.jsx
import { useState } from "react";
import {
  Steps,
  Form,
  Input,
  Select,
  InputNumber,
  Button,
  Space,
  message,
} from "antd";
import {
  UserOutlined,
  ContactsOutlined,
  EnvironmentOutlined,
  MessageOutlined,
} from "@ant-design/icons";
import { useMutation } from "@tanstack/react-query";
import { enrollmentService } from "@/api/services/enrollment.service";
import { SCHEDULE_PREFERENCES, EXPERIENCE_LEVELS } from "@/lib/constants";

const { TextArea } = Input;
const { Option } = Select;

const EnrollmentStepsForm = ({ onSuccess }) => {
  const [current, setCurrent] = useState(0);
  const [form] = Form.useForm();

  const submitMutation = useMutation({
    mutationFn: enrollmentService.submitEnrollment,
    onSuccess: (response) => {
      message.success("Enrollment submitted successfully!");
      if (onSuccess) {
        onSuccess(response.data);
      }
      form.resetFields();
      setCurrent(0);
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to submit enrollment"
      );
    },
  });

  const steps = [
    {
      title: "Student Info",
      icon: <UserOutlined />,
      content: (
        <>
          <Form.Item
            name="className"
            label="Select Class"
            rules={[{ required: true, message: "Please select a class" }]}
          >
            <Select placeholder="Choose your class level" size="large">
              <Option value="Beginner Chess Course">
                Beginner Chess Course
              </Option>
              <Option value="Intermediate Chess Course">
                Intermediate Chess Course
              </Option>
              <Option value="Advanced Chess Course">
                Advanced Chess Course
              </Option>
              <Option value="Tournament Preparation">
                Tournament Preparation
              </Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="studentName"
            label="Student Name"
            rules={[
              { required: true, message: "Please enter student name" },
              { min: 2, message: "Name must be at least 2 characters" },
            ]}
          >
            <Input placeholder="Full name" size="large" />
          </Form.Item>

          <Form.Item
            name="studentEmail"
            label="Student Email"
            rules={[
              { required: true, message: "Please enter email" },
              { type: "email", message: "Please enter valid email" },
            ]}
          >
            <Input placeholder="student@example.com" size="large" />
          </Form.Item>

          <Form.Item
            name="studentPhone"
            label="Student Phone"
            rules={[
              { required: true, message: "Please enter phone number" },
              {
                pattern: /^[6-9]\d{9}$/,
                message: "Please enter valid 10-digit phone",
              },
            ]}
          >
            <Input placeholder="9876543210" size="large" maxLength={10} />
          </Form.Item>

          <Form.Item
            name="studentAge"
            label="Student Age"
            rules={[
              { required: true, message: "Please enter age" },
              {
                type: "number",
                min: 5,
                max: 18,
                message: "Age must be between 5-18",
              },
            ]}
          >
            <InputNumber
              placeholder="Age"
              size="large"
              style={{ width: "100%" }}
              min={5}
              max={18}
            />
          </Form.Item>

          <Form.Item
            name="previousExperience"
            label="Chess Experience"
            rules={[
              { required: true, message: "Please select experience level" },
            ]}
          >
            <Select placeholder="Select experience level" size="large">
              {Object.entries(EXPERIENCE_LEVELS).map(([key, value]) => (
                <Option key={value} value={value}>
                  {key.replace(/_/g, " ")}
                </Option>
              ))}
            </Select>
          </Form.Item>
        </>
      ),
    },
    {
      title: "Parent/Guardian",
      icon: <ContactsOutlined />,
      content: (
        <>
          <Form.Item
            name="parentName"
            label="Parent/Guardian Name"
            rules={[{ required: true, message: "Please enter parent name" }]}
          >
            <Input placeholder="Full name" size="large" />
          </Form.Item>

          <Form.Item
            name="parentEmail"
            label="Parent Email"
            rules={[
              { required: true, message: "Please enter email" },
              { type: "email", message: "Please enter valid email" },
            ]}
          >
            <Input placeholder="parent@example.com" size="large" />
          </Form.Item>

          <Form.Item
            name="parentPhone"
            label="Parent Phone"
            rules={[
              { required: true, message: "Please enter phone number" },
              {
                pattern: /^[6-9]\d{9}$/,
                message: "Please enter valid 10-digit phone",
              },
            ]}
          >
            <Input placeholder="9876543210" size="large" maxLength={10} />
          </Form.Item>
        </>
      ),
    },
    {
      title: "Address",
      icon: <EnvironmentOutlined />,
      content: (
        <>
          <Form.Item
            name="address"
            label="Address"
            rules={[
              { required: true, message: "Please enter address" },
              { min: 10, message: "Address must be at least 10 characters" },
            ]}
          >
            <TextArea rows={3} placeholder="House no, Street, Area" />
          </Form.Item>

          <Form.Item
            name="city"
            label="City"
            rules={[{ required: true, message: "Please enter city" }]}
          >
            <Input placeholder="City name" size="large" />
          </Form.Item>

          <Form.Item
            name="state"
            label="State"
            rules={[{ required: true, message: "Please enter state" }]}
          >
            <Input placeholder="State name" size="large" />
          </Form.Item>

          <Form.Item
            name="pincode"
            label="Pincode"
            rules={[
              { required: true, message: "Please enter pincode" },
              {
                pattern: /^\d{6}$/,
                message: "Please enter valid 6-digit pincode",
              },
            ]}
          >
            <Input placeholder="560001" size="large" maxLength={6} />
          </Form.Item>
        </>
      ),
    },
    {
      title: "Preferences",
      icon: <MessageOutlined />,
      content: (
        <>
          <Form.Item
            name="preferredSchedule"
            label="Preferred Schedule"
            rules={[{ required: true, message: "Please select schedule" }]}
          >
            <Select placeholder="Select preferred time" size="large">
              {Object.entries(SCHEDULE_PREFERENCES).map(([key, value]) => (
                <Option key={value} value={value}>
                  {key}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="preferredDays"
            label="Preferred Days"
            rules={[{ required: true, message: "Please enter preferred days" }]}
          >
            <Input placeholder="e.g., Monday, Wednesday, Friday" size="large" />
          </Form.Item>

          <Form.Item name="message" label="Additional Message">
            <TextArea
              rows={4}
              placeholder="Any specific requirements or questions..."
              maxLength={500}
              showCount
            />
          </Form.Item>
        </>
      ),
    },
  ];

  const next = async () => {
    try {
      // Validate current step fields
      const stepFields = {
        0: [
          "className",
          "studentName",
          "studentEmail",
          "studentPhone",
          "studentAge",
          "previousExperience",
        ],
        1: ["parentName", "parentEmail", "parentPhone"],
        2: ["address", "city", "state", "pincode"],
        3: ["preferredSchedule", "preferredDays"],
      };

      await form.validateFields(stepFields[current]);
      setCurrent(current + 1);
    } catch (error) {
      console.error("Validation failed:", error);
    }
  };

  const prev = () => {
    setCurrent(current - 1);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      submitMutation.mutate(values);
    } catch (error) {
      message.error("Please fill all required fields");
    }
  };

  return (
    <div>
      <Steps current={current} style={{ marginBottom: 32 }}>
        {steps.map((item) => (
          <Steps.Step key={item.title} title={item.title} icon={item.icon} />
        ))}
      </Steps>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        autoComplete="off"
      >
        <div style={{ minHeight: 400 }}>{steps[current].content}</div>

        <div style={{ marginTop: 24 }}>
          <Space>
            {current > 0 && <Button onClick={prev}>Previous</Button>}
            {current < steps.length - 1 && (
              <Button type="primary" onClick={next}>
                Next
              </Button>
            )}
            {current === steps.length - 1 && (
              <Button
                type="primary"
                onClick={handleSubmit}
                loading={submitMutation.isLoading}
              >
                Submit Enrollment
              </Button>
            )}
          </Space>
        </div>
      </Form>
    </div>
  );
};

export default EnrollmentStepsForm;

// src/features/player/components/ParticipantFormModal.jsx
import { Modal, Form, Input, DatePicker, Select, Radio, Checkbox, Alert } from "antd";
import { useEffect } from "react";
import dayjs from "dayjs";

const { Option } = Select;

const ParticipantFormModal = ({
  open,
  onCancel,
  onSubmit,
  initialValues,
  loading,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (open) {
      if (initialValues) {
        form.setFieldsValue({
          ...initialValues,
          dateOfBirth: initialValues.dateOfBirth
            ? dayjs(initialValues.dateOfBirth)
            : null,
          isGovtStudent: initialValues.isGovtStudent || false,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, initialValues, form]);

  const handleFinish = (values) => {
    const formattedValues = {
      ...values,
      dateOfBirth: values.dateOfBirth.format("YYYY-MM-DD"),
    };
    onSubmit(formattedValues);
  };

  return (
    <Modal
      title={initialValues ? "Edit Participant" : "Add Participant"}
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={loading}
      width={600}
      destroyOnClose
    >
      <Form form={form} layout="vertical" onFinish={handleFinish} size="large">
        <Form.Item
          name="fullName"
          label="Full Name"
          rules={[{ required: true, message: "Please enter full name" }]}
        >
          <Input placeholder="Enter full name" />
        </Form.Item>

        <Form.Item
          name="dateOfBirth"
          label="Date of Birth"
          rules={[{ required: true, message: "Please select date of birth" }]}
        >
          <DatePicker
            style={{ width: "100%" }}
            format="YYYY-MM-DD"
            disabledDate={(current) =>
              current && current > dayjs().endOf("day")
            }
          />
        </Form.Item>

        <Form.Item
          name="gender"
          label="Sex"
          rules={[{ required: true, message: "Please select sex" }]}
        >
          <Radio.Group>
            <Radio value="MALE">Male</Radio>
            <Radio value="FEMALE">Female</Radio>
            <Radio value="OTHERS">Others</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item
          name="eventRated"
          label="Event Rated"
        >
          <Select placeholder="Select event level" allowClear>
            <Option value="FIDE_RATED">FIDE Rated</Option>
            <Option value="STATE_LEVEL">State Level</Option>
            <Option value="DISTRICT_LEVEL">District Level</Option>
            <Option value="INTER_SCHOOL_LEVEL">Inter School Level</Option>
            <Option value="COLLEGE_LEVEL">College Level</Option>
          </Select>
        </Form.Item>

        <Form.Item
          name="contactNumber"
          label="Contact Number"
          rules={[
            {
              pattern: /^[0-9]{10}$/,
              message: "Please enter a valid 10-digit phone number",
            },
          ]}
        >
          <Input placeholder="Enter 10-digit contact number" maxLength={10} />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email (Optional)"
          rules={[
            {
              type: "email",
              message: "Please enter a valid email address",
            },
          ]}
        >
          <Input placeholder="Enter email address" />
        </Form.Item>

        <Form.Item name="fideId" label="FIDE ID (Optional)">
          <Input placeholder="Enter FIDE ID" />
        </Form.Item>

        <Form.Item
          name="isGovtStudent"
          valuePropName="checked"
        >
          <Checkbox>Government School Student</Checkbox>
        </Form.Item>

        <Alert
          message="Government School Student Concession"
          description="If you are a government school student, check the box above. This may make you eligible for discounted entry fees in events that offer government student concessions."
          type="info"
          showIcon
          style={{ marginBottom: 0 }}
        />
      </Form>
    </Modal>
  );
};

export default ParticipantFormModal;

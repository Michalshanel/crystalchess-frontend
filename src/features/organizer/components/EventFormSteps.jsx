// src/features/organizer/components/EventFormSteps.jsx
import {
  Card,
  Form,
  Input,
  Select,
  DatePicker,
  TimePicker,
  InputNumber,
  Button,
  Upload,
  Space,
  Descriptions,
  Tag,
  Spin,
  Switch,
  Radio,
  Divider,
  Alert,
} from "antd";
import { UploadOutlined, GlobalOutlined, EnvironmentOutlined } from "@ant-design/icons";
import { useState } from "react";
import dayjs from "dayjs";
import useCategories from "../../events/hooks/useCategories";

const { TextArea } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;

const EventFormSteps = ({
  currentStep,
  formData,
  onStepComplete,
  onBack,
  loading,
}) => {
  const { data: categories = [], isLoading: categoriesLoading } = useCategories();
  const [form] = Form.useForm();
  const [imageFile, setImageFile] = useState(null);
  const [fileList, setFileList] = useState([]);

  const handleFinish = (values) => {
    const stepData = { ...values };

    if (currentStep === 1 && values.dateRange) {
      stepData.startDate = values.dateRange[0].format("YYYY-MM-DD");
      stepData.endDate = values.dateRange[1].format("YYYY-MM-DD");
      if (values.registrationDeadline) {
        stepData.registrationDeadline = values.registrationDeadline.format("YYYY-MM-DD");
      }
      if (values.startTime) {
        stepData.startTime = values.startTime.format("HH:mm");
      }
      if (values.endTime) {
        stepData.endTime = values.endTime.format("HH:mm");
      }
      delete stepData.dateRange;
    }

    if (imageFile) {
      stepData.image = imageFile;
    }

    onStepComplete(stepData);
  };

  // Step 0: Basic Info
  const BasicInfoStep = () => (
    <Card>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={formData}
      >
        <Form.Item name="name" label="Event Name" rules={[{ required: true }]}>
          <Input placeholder="e.g., National Chess Championship 2024" />
        </Form.Item>

        <Form.Item
          name="description"
          label="Description"
          rules={[{ required: true }]}
        >
          <TextArea rows={4} placeholder="Describe your event..." />
        </Form.Item>

        <Form.Item
          name="eventType"
          label="Event Type (Optional)"
        >
          <Select placeholder="Select event type" allowClear>
            <Option value="FIDE_RATED">FIDE Rated</Option>
            <Option value="STATE_LEVEL">State Level</Option>
            <Option value="DISTRICT_LEVEL">District Level</Option>
            <Option value="INTER_SCHOOL_LEVEL">Inter School Level</Option>
            <Option value="COLLEGE_LEVEL">College Level</Option>
          </Select>
        </Form.Item>

        <Form.Item name="categories" label="Age Categories" rules={[{ required: true, message: "Please select at least one category" }]}>
          <Select
            mode="multiple"
            placeholder="Select age categories"
            loading={categoriesLoading}
            optionLabelProp="label"
          >
            {categories.map((cat) => (
              <Option key={cat.categoryId} value={cat.categoryId} label={cat.categoryName}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{cat.categoryName}</span>
                  <span style={{ color: "#888" }}>
                    {cat.ageLimit ? `≤ ${cat.ageLimit} years` : "All ages"}
                  </span>
                </div>
              </Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item label="Event Image">
          <Upload
            beforeUpload={(file) => {
              setImageFile(file);
              setFileList([file]);
              return false;
            }}
            onRemove={() => {
              setImageFile(null);
              setFileList([]);
            }}
            fileList={fileList}
            maxCount={1}
            accept="image/*"
            listType="picture"
          >
            <Button icon={<UploadOutlined />}>Select Image</Button>
          </Upload>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Next
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );

  // Step 1: Schedule
  const ScheduleStep = () => (
    <Card>
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        initialValues={formData}
      >
        <Form.Item
          name="dateRange"
          label="Event Dates"
          rules={[{ required: true }]}
        >
          <RangePicker style={{ width: "100%" }} />
        </Form.Item>

        <Space style={{ width: "100%" }} size="middle">
          <Form.Item
            name="startTime"
            label="Start Time"
            rules={[{ required: true, message: "Please select start time" }]}
            style={{ flex: 1 }}
          >
            <TimePicker format="HH:mm" style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="endTime"
            label="End Time"
            style={{ flex: 1 }}
          >
            <TimePicker format="HH:mm" style={{ width: "100%" }} />
          </Form.Item>
        </Space>

        <Form.Item
          name="registrationDeadline"
          label="Registration Deadline"
        >
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item name="venue" label="Venue" rules={[{ required: true }]}>
          <Input placeholder="Event venue address" />
        </Form.Item>

        <Form.Item name="city" label="City" rules={[{ required: true }]}>
          <Input placeholder="City name" />
        </Form.Item>

        <Form.Item name="state" label="State" rules={[{ required: true }]}>
          <Input placeholder="State name" />
        </Form.Item>

        <Form.Item>
          <Space>
            <Button onClick={onBack}>Back</Button>
            <Button type="primary" htmlType="submit">
              Next
            </Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );

  // Step 2: Registration
  const RegistrationStep = () => {
    const [showConcession, setShowConcession] = useState(formData.govtConcessionEnabled || false);
    const [isOnline, setIsOnline] = useState(formData.isOnline || false);

    return (
      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
          initialValues={{
            ...formData,
            isOnline: formData.isOnline || false,
            govtConcessionEnabled: formData.govtConcessionEnabled || false,
          }}
        >
          {/* Event Mode Selection */}
          <Form.Item
            name="isOnline"
            label="Event Mode"
            rules={[{ required: true }]}
          >
            <Radio.Group
              onChange={(e) => setIsOnline(e.target.value)}
              optionType="button"
              buttonStyle="solid"
              style={{ width: "100%" }}
            >
              <Radio.Button value={false} style={{ width: "50%", textAlign: "center" }}>
                <EnvironmentOutlined /> Offline Event
              </Radio.Button>
              <Radio.Button value={true} style={{ width: "50%", textAlign: "center" }}>
                <GlobalOutlined /> Online Event
              </Radio.Button>
            </Radio.Group>
          </Form.Item>

          {!isOnline && (
            <Alert
              message="Platform Fee"
              description="A platform fee of ₹10 per participant will be added for offline events."
              type="info"
              showIcon
              style={{ marginBottom: 16 }}
            />
          )}

          <Form.Item
            name="maxParticipants"
            label="Maximum Participants"
            rules={[{ required: true }]}
          >
            <InputNumber min={1} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="entryFee"
            label="Entry Fee (₹)"
            rules={[{ required: true }]}
          >
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>

          <Form.Item
            name="prizePool"
            label="Prize Pool (₹)"
            rules={[{ required: true }]}
          >
            <InputNumber min={0} style={{ width: "100%" }} />
          </Form.Item>

          <Divider>Government Student Concession (Optional)</Divider>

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
            <>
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
                noStyle
                shouldUpdate={(prevValues, currentValues) =>
                  prevValues.govtConcessionType !== currentValues.govtConcessionType
                }
              >
                {({ getFieldValue }) => {
                  const concessionType = getFieldValue("govtConcessionType");
                  return (
                    <Form.Item
                      name="govtConcessionValue"
                      label={
                        concessionType === "PERCENTAGE"
                          ? "Discount Percentage"
                          : "Discount Amount (₹)"
                      }
                      rules={[
                        { required: showConcession, message: "Please enter concession value" },
                      ]}
                    >
                      <InputNumber
                        min={0}
                        max={concessionType === "PERCENTAGE" ? 100 : undefined}
                        style={{ width: "100%" }}
                        placeholder={
                          concessionType === "PERCENTAGE"
                            ? "e.g., 20 for 20% discount"
                            : "e.g., 50 for ₹50 discount"
                        }
                        addonAfter={concessionType === "PERCENTAGE" ? "%" : "₹"}
                      />
                    </Form.Item>
                  );
                }}
              </Form.Item>

              <Alert
                message="Government Student Verification"
                description="Students must mark themselves as 'Government School Student' when adding participant to avail this concession."
                type="warning"
                showIcon
                style={{ marginBottom: 16 }}
              />
            </>
          )}

          <Divider>Contact Information</Divider>

          <Form.Item
            name="contactEmail"
            label="Contact Email"
            rules={[{ required: true, type: "email" }]}
          >
            <Input placeholder="Contact email for queries" />
          </Form.Item>

          <Form.Item
            name="contactPhone"
            label="Contact Phone"
            rules={[{ required: true }]}
          >
            <Input placeholder="Contact phone number" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button onClick={onBack}>Back</Button>
              <Button type="primary" htmlType="submit">
                Next
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    );
  };

  // Helper to get category names from IDs
  const getCategoryNames = (categoryIds) => {
    if (!categoryIds || categoryIds.length === 0) return [];
    return categoryIds
      .map((id) => categories.find((c) => c.categoryId === id))
      .filter(Boolean);
  };

  // Step 3: Review
  const ReviewStep = () => (
    <Card title="Review Event Details">
      <Descriptions column={1} bordered>
        <Descriptions.Item label="Event Name">
          {formData.name}
        </Descriptions.Item>
        <Descriptions.Item label="Event Mode">
          <Tag color={formData.isOnline ? "blue" : "green"}>
            {formData.isOnline ? (
              <><GlobalOutlined /> Online Event</>
            ) : (
              <><EnvironmentOutlined /> Offline Event</>
            )}
          </Tag>
          {!formData.isOnline && (
            <span style={{ marginLeft: 8, color: "#666" }}>
              (₹10 platform fee per participant)
            </span>
          )}
        </Descriptions.Item>
        <Descriptions.Item label="Event Type">
          {formData.eventType || "Not specified"}
        </Descriptions.Item>
        <Descriptions.Item label="Age Categories">
          {formData.categories && formData.categories.length > 0 ? (
            <Space wrap>
              {getCategoryNames(formData.categories).map((cat) => (
                <Tag key={cat.categoryId} color="blue">
                  {cat.categoryName} {cat.ageLimit ? `(≤${cat.ageLimit})` : "(All ages)"}
                </Tag>
              ))}
            </Space>
          ) : (
            "Not specified"
          )}
        </Descriptions.Item>
        <Descriptions.Item label="Dates">
          {formData.startDate} to {formData.endDate}
        </Descriptions.Item>
        <Descriptions.Item label="Time">
          {formData.startTime}{formData.endTime ? ` - ${formData.endTime}` : ""}
        </Descriptions.Item>
        <Descriptions.Item label="Venue">{formData.venue}, {formData.city}, {formData.state}</Descriptions.Item>
        <Descriptions.Item label="Max Participants">
          {formData.maxParticipants}
        </Descriptions.Item>
        <Descriptions.Item label="Entry Fee">
          ₹{formData.entryFee}
        </Descriptions.Item>
        <Descriptions.Item label="Prize Pool">
          ₹{formData.prizePool}
        </Descriptions.Item>
        {formData.govtConcessionEnabled && (
          <Descriptions.Item label="Govt. Student Concession">
            <Tag color="orange">
              {formData.govtConcessionType === "PERCENTAGE"
                ? `${formData.govtConcessionValue}% discount`
                : `₹${formData.govtConcessionValue} discount`}
            </Tag>
          </Descriptions.Item>
        )}
      </Descriptions>

      <div style={{ marginTop: 24 }}>
        <Space>
          <Button onClick={onBack}>Back</Button>
          <Button
            type="primary"
            loading={loading}
            onClick={() => onStepComplete({})}
          >
            Create Event
          </Button>
        </Space>
      </div>
    </Card>
  );

  const steps = [
    <BasicInfoStep key="basic" />,
    <ScheduleStep key="schedule" />,
    <RegistrationStep key="registration" />,
    <ReviewStep key="review" />,
  ];

  return steps[currentStep];
};

export default EventFormSteps;

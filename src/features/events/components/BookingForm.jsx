// src/features/events/components/BookingForm.jsx
import { Card, Form, Select, Button, Alert, message, Spin, Tag, Tooltip, Space, Divider, Descriptions, Typography } from "antd";
import { useQuery, useMutation } from "@tanstack/react-query";
import { WarningOutlined, UserOutlined, DeleteOutlined, GlobalOutlined, EnvironmentOutlined, CheckCircleOutlined } from "@ant-design/icons";
import participantService from "../../../api/services/participant.service";
import bookingService from "../../../api/services/booking.service";
import { useState, useMemo } from "react";

const { Text } = Typography;

const { Option } = Select;

const BookingForm = ({ event, onSubmit }) => {
  const [form] = Form.useForm();
  // Store selected participants with their category: [{participantId, categoryCode}]
  const [selectedParticipants, setSelectedParticipants] = useState([]);

  // Fetch user's participants
  const { data: participantsData, isLoading } = useQuery({
    queryKey: ["participants"],
    queryFn: () => participantService.getParticipants(),
  });

  // Extract participants array from response
  const participants = Array.isArray(participantsData)
    ? participantsData
    : (participantsData?.data || []);

  // Create booking mutation
  const createBookingMutation = useMutation({
    mutationFn: bookingService.createBooking,
    onSuccess: (response) => {
      message.success("Booking created successfully!");
      onSubmit(response.data || response);
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to create booking"
      );
    },
  });

  // Calculate age by year (not exact date)
  const calculateAgeByYear = (dateOfBirth) => {
    if (!dateOfBirth) return null;
    const birthYear = new Date(dateOfBirth).getFullYear();
    const currentYear = new Date().getFullYear();
    return currentYear - birthYear;
  };

  // Check if participant is eligible for any category
  const getParticipantEligibility = (participant) => {
    const age = calculateAgeByYear(participant.dateOfBirth);
    if (age === null) return { eligible: true, categories: [], age: null };

    // If event has no categories, everyone is eligible
    if (!event.categories || event.categories.length === 0) {
      return { eligible: true, categories: [], age };
    }

    // Find eligible categories for this participant
    const eligibleCategories = event.categories.filter(
      (category) => !category.ageLimit || age <= category.ageLimit
    );

    return {
      eligible: eligibleCategories.length > 0,
      categories: eligibleCategories,
      age,
      allCategories: event.categories,
    };
  };

  const handleFinish = () => {
    if (selectedParticipants.length === 0) {
      message.error("Please select at least one participant");
      return;
    }

    // Check if all participants have categories assigned (when event has categories)
    const hasCategories = event.categories && event.categories.length > 0;
    if (hasCategories) {
      const missingCategory = selectedParticipants.find((p) => !p.categoryCode);
      if (missingCategory) {
        message.error("Please select a category for all participants");
        return;
      }
    }

    const bookingData = {
      eventId: event.eventId || event._id,
      participants: selectedParticipants.map((p) => ({
        participantId: p.participantId,
        categoryCode: p.categoryCode || "OPEN", // Default to OPEN if no categories
      })),
    };
    createBookingMutation.mutate(bookingData);
  };

  // Add a participant to the selection
  const handleAddParticipant = (participantId) => {
    const participant = participants.find(
      (p) => p.participantId === participantId || p._id === participantId
    );
    if (!participant) return;

    const hasCategories = event.categories && event.categories.length > 0;
    const { eligible, categories } = getParticipantEligibility(participant);

    if (hasCategories && !eligible) {
      message.error("This participant is not eligible for any category");
      return;
    }

    // Check if already selected
    if (selectedParticipants.find((p) => p.participantId === participantId)) {
      message.warning("Participant already selected");
      return;
    }

    // Determine category code
    let defaultCategory;
    if (!hasCategories) {
      // No categories defined - use OPEN
      defaultCategory = "OPEN";
    } else if (categories.length === 1) {
      // Only one eligible category - auto-select it
      defaultCategory = categories[0].categoryCode;
    } else {
      // Multiple categories - user must select
      defaultCategory = null;
    }

    setSelectedParticipants([
      ...selectedParticipants,
      {
        participantId,
        participantName: participant.fullName || participant.name,
        categoryCode: defaultCategory,
        eligibleCategories: categories,
        age: calculateAgeByYear(participant.dateOfBirth),
        isGovtStudent: participant.isGovtStudent || false,
      },
    ]);
  };

  // Remove a participant from selection
  const handleRemoveParticipant = (participantId) => {
    setSelectedParticipants(
      selectedParticipants.filter((p) => p.participantId !== participantId)
    );
  };

  // Update participant's category
  const handleCategoryChange = (participantId, categoryCode) => {
    setSelectedParticipants(
      selectedParticipants.map((p) =>
        p.participantId === participantId ? { ...p, categoryCode } : p
      )
    );
  };

  // Calculate price breakdown with platform fee and government concession
  const priceBreakdown = useMemo(() => {
    const entryFee = Number(event.entryFee || 0);
    const platformFeePerParticipant = 10; // ₹10 per participant for offline events
    const isOnline = event.isOnline || false;
    const govtConcessionType = event.govtConcessionType;
    const govtConcessionValue = Number(event.govtConcessionValue || 0);

    let totalEventFee = 0;
    let totalConcession = 0;
    let govtStudentCount = 0;

    // Calculate fees for each participant
    selectedParticipants.forEach((participant) => {
      let participantFee = entryFee;

      // Apply government student concession if applicable
      if (participant.isGovtStudent && govtConcessionType && govtConcessionValue > 0) {
        govtStudentCount++;
        if (govtConcessionType === "RUPEES") {
          const discount = Math.min(govtConcessionValue, entryFee);
          participantFee = Math.max(0, entryFee - discount);
          totalConcession += discount;
        } else if (govtConcessionType === "PERCENTAGE") {
          const discount = (entryFee * govtConcessionValue) / 100;
          participantFee = Math.max(0, entryFee - discount);
          totalConcession += discount;
        }
      }

      totalEventFee += participantFee;
    });

    // Platform fee only for offline events
    const platformFee = isOnline ? 0 : platformFeePerParticipant * selectedParticipants.length;
    const totalAmount = totalEventFee + platformFee;

    return {
      entryFeePerParticipant: entryFee,
      participantCount: selectedParticipants.length,
      subtotal: entryFee * selectedParticipants.length,
      totalEventFee,
      platformFee,
      totalConcession,
      govtStudentCount,
      totalAmount,
      isOnline,
      hasConcession: govtConcessionType && govtConcessionValue > 0,
      concessionType: govtConcessionType,
      concessionValue: govtConcessionValue,
    };
  }, [selectedParticipants, event]);

  const totalAmount = priceBreakdown.totalAmount;

  if (isLoading) {
    return (
      <Card>
        <div style={{ textAlign: "center", padding: 40 }}>
          <Spin tip="Loading participants..." />
        </div>
      </Card>
    );
  }

  if (participants.length === 0) {
    return (
      <Card>
        <Alert
          message="No Participants Found"
          description="You need to add participants before booking. Please add participants from your dashboard."
          type="warning"
          showIcon
          action={
            <Button type="primary" href="/player/participants">
              Add Participants
            </Button>
          }
        />
      </Card>
    );
  }

  // Get categories info for display
  const hasCategories = event.categories && event.categories.length > 0;

  return (
    <Card title="Select Participants">
      <Form form={form} layout="vertical" onFinish={handleFinish} size="large">
        <Alert
          message="Event Information"
          description={
            <div>
              <p>
                <strong>Event Mode:</strong>{" "}
                <Tag color={event.isOnline ? "blue" : "green"}>
                  {event.isOnline ? (
                    <><GlobalOutlined /> Online Event</>
                  ) : (
                    <><EnvironmentOutlined /> Offline Event</>
                  )}
                </Tag>
              </p>
              <p>
                <strong>Entry Fee:</strong> ₹{Number(event.entryFee || 0).toLocaleString()}{" "}
                per participant
                {!event.isOnline && (
                  <Text type="secondary"> (+₹10 platform fee)</Text>
                )}
              </p>
              <p>
                <strong>Available Spots:</strong>{" "}
                {(event.maxCapacity || 0) - (event.currentBookings || 0)}
              </p>
              {priceBreakdown.hasConcession && (
                <p>
                  <strong>Govt. Student Concession:</strong>{" "}
                  <Tag color="orange">
                    {priceBreakdown.concessionType === "PERCENTAGE"
                      ? `${priceBreakdown.concessionValue}% discount`
                      : `₹${priceBreakdown.concessionValue} discount`}
                  </Tag>
                </p>
              )}
              {hasCategories && (
                <div style={{ marginTop: 8 }}>
                  <strong>Age Categories:</strong>
                  <div style={{ marginTop: 4, display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {event.categories.map((cat) => (
                      <Tag key={cat.categoryId} color="cyan">
                        {cat.categoryName}
                        {cat.ageLimit && ` (Under ${cat.ageLimit})`}
                      </Tag>
                    ))}
                  </div>
                </div>
              )}
            </div>
          }
          type="info"
          style={{ marginBottom: 24 }}
        />

        {hasCategories && (
          <Alert
            message="Age Restriction"
            description="Participant age is calculated by year (current year - birth year). Only participants within the age limit can be registered."
            type="warning"
            showIcon
            style={{ marginBottom: 24 }}
          />
        )}

        <Form.Item label="Add Participant">
          <Select
            placeholder="Select a participant to add"
            onChange={handleAddParticipant}
            value={null}
            optionFilterProp="children"
            showSearch
          >
            {participants.map((participant) => {
              const { eligible, age, categories } = getParticipantEligibility(participant);
              const participantId = participant.participantId || participant._id;
              const participantName = participant.fullName || participant.name;
              const alreadySelected = selectedParticipants.find(
                (p) => p.participantId === participantId
              );

              return (
                <Option
                  key={participantId}
                  value={participantId}
                  disabled={!eligible || alreadySelected}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span>
                      {participantName}
                      {age !== null && ` - ${age} years`}
                    </span>
                    {alreadySelected ? (
                      <Tag color="blue" style={{ marginLeft: 8 }}>Already Added</Tag>
                    ) : !eligible ? (
                      <Tooltip title="Age exceeds all category limits">
                        <Tag color="red" style={{ marginLeft: 8 }}>
                          <WarningOutlined /> Not Eligible
                        </Tag>
                      </Tooltip>
                    ) : hasCategories && categories.length > 0 ? (
                      <Tag color="green" style={{ marginLeft: 8 }}>
                        {categories.map((c) => c.categoryName).join(", ")}
                      </Tag>
                    ) : null}
                  </div>
                </Option>
              );
            })}
          </Select>
        </Form.Item>

        {/* Selected Participants List */}
        {selectedParticipants.length > 0 && (
          <Card
            size="small"
            title={`Selected Participants (${selectedParticipants.length})`}
            style={{ marginBottom: 24 }}
          >
            {selectedParticipants.map((selected, index) => (
              <div key={selected.participantId}>
                {index > 0 && <Divider style={{ margin: "12px 0" }} />}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 12,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <UserOutlined />
                    <span style={{ fontWeight: 500 }}>{selected.participantName}</span>
                    <Tag>{selected.age} years</Tag>
                    {selected.isGovtStudent && priceBreakdown.hasConcession && (
                      <Tag color="orange" icon={<CheckCircleOutlined />}>
                        Govt. Student
                      </Tag>
                    )}
                  </div>
                  <Space>
                    {hasCategories && selected.eligibleCategories?.length > 0 && (
                      <Select
                        placeholder="Select Category"
                        value={selected.categoryCode}
                        onChange={(value) =>
                          handleCategoryChange(selected.participantId, value)
                        }
                        style={{ minWidth: 150 }}
                        size="small"
                      >
                        {selected.eligibleCategories.map((cat) => (
                          <Option key={cat.categoryCode} value={cat.categoryCode}>
                            {cat.categoryName}
                            {cat.ageLimit && ` (U${cat.ageLimit})`}
                          </Option>
                        ))}
                      </Select>
                    )}
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined />}
                      onClick={() => handleRemoveParticipant(selected.participantId)}
                      size="small"
                    >
                      Remove
                    </Button>
                  </Space>
                </div>
              </div>
            ))}
          </Card>
        )}

        {selectedParticipants.length > 0 && (
          <Card
            size="small"
            title="Price Breakdown"
            style={{ marginBottom: 24, background: "#f6ffed", borderColor: "#b7eb8f" }}
          >
            <Descriptions column={1} size="small">
              <Descriptions.Item label="Entry Fee">
                {priceBreakdown.participantCount} × ₹{priceBreakdown.entryFeePerParticipant.toLocaleString()} = ₹{priceBreakdown.subtotal.toLocaleString()}
              </Descriptions.Item>
              {priceBreakdown.totalConcession > 0 && (
                <Descriptions.Item label={<Text type="success">Govt. Student Discount ({priceBreakdown.govtStudentCount} student{priceBreakdown.govtStudentCount > 1 ? "s" : ""})</Text>}>
                  <Text type="success">- ₹{priceBreakdown.totalConcession.toLocaleString()}</Text>
                </Descriptions.Item>
              )}
              {priceBreakdown.platformFee > 0 && (
                <Descriptions.Item label={<Text type="secondary">Platform Fee ({priceBreakdown.participantCount} × ₹10)</Text>}>
                  <Text type="secondary">+ ₹{priceBreakdown.platformFee.toLocaleString()}</Text>
                </Descriptions.Item>
              )}
            </Descriptions>
            <Divider style={{ margin: "12px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Text strong style={{ fontSize: 16 }}>Total Amount</Text>
              <Text strong style={{ fontSize: 20, color: "#52c41a" }}>
                ₹{totalAmount.toLocaleString()}
              </Text>
            </div>
            {priceBreakdown.hasConcession && priceBreakdown.govtStudentCount === 0 && (
              <Alert
                message="Govt. student concession available"
                description="Mark participants as 'Government School Student' in your participant list to avail the discount."
                type="info"
                showIcon
                style={{ marginTop: 12 }}
              />
            )}
          </Card>
        )}

        <Form.Item>
          <Button
            type="primary"
            onClick={handleFinish}
            loading={createBookingMutation.isPending}
            disabled={selectedParticipants.length === 0}
            block
          >
            Continue to Review
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default BookingForm;

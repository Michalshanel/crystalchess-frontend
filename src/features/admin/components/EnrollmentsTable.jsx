// src/features/admin/components/EnrollmentsTable.jsx
import { useState } from "react";
import {
  Table,
  Tag,
  Button,
  Space,
  Tooltip,
  Modal,
  Input,
  message,
  Typography,
  Avatar,
  Dropdown,
} from "antd";
import {
  CheckCircleOutlined,
  CloseCircleOutlined,
  EyeOutlined,
  DeleteOutlined,
  MoreOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  CalendarOutlined,
  BookOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import enrollmentService from "../../../api/services/enrollment.service";
import dayjs from "dayjs";

const { Text, Title } = Typography;
const { TextArea } = Input;

const STATUS_CONFIG = {
  PENDING: {
    color: "orange",
    bgColor: "rgba(245, 158, 11, 0.1)",
    label: "Pending",
  },
  APPROVED: {
    color: "green",
    bgColor: "rgba(16, 185, 129, 0.1)",
    label: "Approved",
  },
  REJECTED: {
    color: "red",
    bgColor: "rgba(239, 68, 68, 0.1)",
    label: "Rejected",
  },
  CANCELLED: {
    color: "gray",
    bgColor: "rgba(100, 116, 139, 0.1)",
    label: "Cancelled",
  },
};

const SCHEDULE_LABELS = {
  MORNING: "Morning",
  AFTERNOON: "Afternoon",
  EVENING: "Evening",
  WEEKEND: "Weekend",
};

const EXPERIENCE_LABELS = {
  NONE: "No Experience",
  BEGINNER: "Beginner",
  INTERMEDIATE: "Intermediate",
  ADVANCED: "Advanced",
};

const EnrollmentsTable = ({ data = [], loading, pagination, onChange, onRefresh }) => {
  const queryClient = useQueryClient();
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);
  const [actionType, setActionType] = useState(null);
  const [remarks, setRemarks] = useState("");

  // Update enrollment status mutation
  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status, remarks }) =>
      enrollmentService.updateEnrollmentStatus(id, status, remarks),
    onSuccess: () => {
      message.success(
        actionType === "APPROVED"
          ? "Enrollment approved successfully"
          : "Enrollment rejected successfully"
      );
      queryClient.invalidateQueries(["admin-enrollments"]);
      setActionModalOpen(false);
      setRemarks("");
      if (onRefresh) onRefresh();
    },
    onError: (error) => {
      message.error(error.response?.data?.message || "Failed to update enrollment");
    },
  });

  // Delete enrollment mutation
  const deleteMutation = useMutation({
    mutationFn: (id) => enrollmentService.deleteEnrollment(id),
    onSuccess: () => {
      message.success("Enrollment deleted successfully");
      queryClient.invalidateQueries(["admin-enrollments"]);
      if (onRefresh) onRefresh();
    },
    onError: (error) => {
      message.error(error.response?.data?.message || "Failed to delete enrollment");
    },
  });

  const handleView = (record) => {
    setSelectedEnrollment(record);
    setViewModalOpen(true);
  };

  const handleAction = (record, action) => {
    setSelectedEnrollment(record);
    setActionType(action);
    setRemarks("");
    setActionModalOpen(true);
  };

  const handleSubmitAction = () => {
    if (!selectedEnrollment) return;

    updateStatusMutation.mutate({
      id: selectedEnrollment.enrollmentId,
      status: actionType,
      remarks: remarks,
    });
  };

  const handleDelete = (record) => {
    Modal.confirm({
      title: "Delete Enrollment",
      content: `Are you sure you want to delete the enrollment for "${record.studentName}"?`,
      okText: "Delete",
      okType: "danger",
      onOk: () => deleteMutation.mutate(record.enrollmentId),
    });
  };

  const getStatusConfig = (status) => {
    return STATUS_CONFIG[status?.toUpperCase()] || STATUS_CONFIG.PENDING;
  };

  const columns = [
    {
      title: "Student",
      key: "student",
      width: 250,
      render: (_, record) => (
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Avatar
            size={40}
            style={{
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            }}
            icon={<UserOutlined />}
          />
          <div>
            <Text strong style={{ display: "block", color: "#1e293b" }}>
              {record.studentName}
            </Text>
            <Text type="secondary" style={{ fontSize: 12 }}>
              Age: {record.studentAge} years
            </Text>
          </div>
        </div>
      ),
    },
    {
      title: "Contact",
      key: "contact",
      width: 220,
      render: (_, record) => (
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
            <MailOutlined style={{ color: "#64748b", fontSize: 12 }} />
            <Text style={{ fontSize: 13 }}>{record.studentEmail}</Text>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <PhoneOutlined style={{ color: "#64748b", fontSize: 12 }} />
            <Text style={{ fontSize: 13 }}>{record.studentPhone}</Text>
          </div>
        </div>
      ),
    },
    {
      title: "Class",
      dataIndex: "className",
      key: "className",
      width: 150,
      render: (className) => (
        <Tag
          icon={<BookOutlined />}
          style={{
            borderRadius: 6,
            background: "rgba(99, 102, 241, 0.1)",
            color: "#6366f1",
            border: "none",
          }}
        >
          {className}
        </Tag>
      ),
    },
    {
      title: "Schedule",
      key: "schedule",
      width: 130,
      render: (_, record) => (
        <div>
          <Tag
            icon={<ClockCircleOutlined />}
            style={{
              borderRadius: 6,
              background: "rgba(16, 185, 129, 0.1)",
              color: "#10b981",
              border: "none",
            }}
          >
            {SCHEDULE_LABELS[record.preferredSchedule] || record.preferredSchedule}
          </Tag>
        </div>
      ),
    },
    {
      title: "Experience",
      dataIndex: "previousExperience",
      key: "previousExperience",
      width: 120,
      render: (experience) => (
        <Text type="secondary" style={{ fontSize: 13 }}>
          {EXPERIENCE_LABELS[experience] || experience || "N/A"}
        </Text>
      ),
    },
    {
      title: "Date",
      dataIndex: "enrollmentDate",
      key: "enrollmentDate",
      width: 120,
      render: (date) => (
        <Tooltip title={dayjs(date).format("MMMM D, YYYY h:mm A")}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <CalendarOutlined style={{ color: "#64748b", fontSize: 12 }} />
            <Text style={{ fontSize: 13 }}>{dayjs(date).format("MMM DD, YYYY")}</Text>
          </div>
        </Tooltip>
      ),
    },
    {
      title: "Status",
      dataIndex: "enrollmentStatus",
      key: "enrollmentStatus",
      width: 120,
      render: (status) => {
        const config = getStatusConfig(status);
        return (
          <Tag
            style={{
              borderRadius: 6,
              background: config.bgColor,
              color: config.color,
              border: "none",
              fontWeight: 500,
            }}
          >
            {config.label}
          </Tag>
        );
      },
    },
    {
      title: "Actions",
      key: "actions",
      width: 150,
      fixed: "right",
      render: (_, record) => {
        const isPending = record.enrollmentStatus?.toUpperCase() === "PENDING";

        const menuItems = [
          {
            key: "view",
            icon: <EyeOutlined />,
            label: "View Details",
            onClick: () => handleView(record),
          },
          ...(isPending
            ? [
                {
                  key: "approve",
                  icon: <CheckCircleOutlined style={{ color: "#10b981" }} />,
                  label: "Approve",
                  onClick: () => handleAction(record, "APPROVED"),
                },
                {
                  key: "reject",
                  icon: <CloseCircleOutlined style={{ color: "#ef4444" }} />,
                  label: "Reject",
                  onClick: () => handleAction(record, "REJECTED"),
                },
              ]
            : []),
          {
            type: "divider",
          },
          {
            key: "delete",
            icon: <DeleteOutlined style={{ color: "#ef4444" }} />,
            label: "Delete",
            danger: true,
            onClick: () => handleDelete(record),
          },
        ];

        return (
          <Space>
            {isPending && (
              <>
                <Tooltip title="Approve">
                  <Button
                    type="text"
                    size="small"
                    icon={<CheckCircleOutlined style={{ color: "#10b981" }} />}
                    onClick={() => handleAction(record, "APPROVED")}
                  />
                </Tooltip>
                <Tooltip title="Reject">
                  <Button
                    type="text"
                    size="small"
                    icon={<CloseCircleOutlined style={{ color: "#ef4444" }} />}
                    onClick={() => handleAction(record, "REJECTED")}
                  />
                </Tooltip>
              </>
            )}
            <Dropdown menu={{ items: menuItems }} trigger={["click"]}>
              <Button type="text" size="small" icon={<MoreOutlined />} />
            </Dropdown>
          </Space>
        );
      },
    },
  ];

  return (
    <>
      <Table
        columns={columns}
        dataSource={data}
        loading={loading}
        rowKey="enrollmentId"
        pagination={{
          ...pagination,
          showSizeChanger: true,
          showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} enrollments`,
        }}
        onChange={onChange}
        scroll={{ x: 1200 }}
        style={{ marginTop: 16 }}
      />

      {/* View Details Modal */}
      <Modal
        title={
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <UserOutlined style={{ color: "#6366f1" }} />
            <span>Enrollment Details</span>
          </div>
        }
        open={viewModalOpen}
        onCancel={() => setViewModalOpen(false)}
        footer={[
          <Button key="close" onClick={() => setViewModalOpen(false)}>
            Close
          </Button>,
        ]}
        width={600}
      >
        {selectedEnrollment && (
          <div style={{ padding: "16px 0" }}>
            {/* Student Info */}
            <Title level={5} style={{ marginBottom: 16, color: "#334155" }}>
              Student Information
            </Title>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginBottom: 24,
              }}
            >
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Name</Text>
                <div><Text strong>{selectedEnrollment.studentName}</Text></div>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Age</Text>
                <div><Text strong>{selectedEnrollment.studentAge} years</Text></div>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Email</Text>
                <div><Text>{selectedEnrollment.studentEmail}</Text></div>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Phone</Text>
                <div><Text>{selectedEnrollment.studentPhone}</Text></div>
              </div>
            </div>

            {/* Parent Info */}
            {(selectedEnrollment.parentName || selectedEnrollment.parentPhone) && (
              <>
                <Title level={5} style={{ marginBottom: 16, color: "#334155" }}>
                  Parent/Guardian Information
                </Title>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                    marginBottom: 24,
                  }}
                >
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>Name</Text>
                    <div><Text>{selectedEnrollment.parentName || "N/A"}</Text></div>
                  </div>
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>Phone</Text>
                    <div><Text>{selectedEnrollment.parentPhone || "N/A"}</Text></div>
                  </div>
                  <div>
                    <Text type="secondary" style={{ fontSize: 12 }}>Email</Text>
                    <div><Text>{selectedEnrollment.parentEmail || "N/A"}</Text></div>
                  </div>
                </div>
              </>
            )}

            {/* Class Info */}
            <Title level={5} style={{ marginBottom: 16, color: "#334155" }}>
              Class Preferences
            </Title>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                marginBottom: 24,
              }}
            >
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Class</Text>
                <div><Text strong>{selectedEnrollment.className}</Text></div>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Schedule</Text>
                <div>
                  <Text>
                    {SCHEDULE_LABELS[selectedEnrollment.preferredSchedule] ||
                      selectedEnrollment.preferredSchedule}
                  </Text>
                </div>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Experience</Text>
                <div>
                  <Text>
                    {EXPERIENCE_LABELS[selectedEnrollment.previousExperience] ||
                      selectedEnrollment.previousExperience ||
                      "None"}
                  </Text>
                </div>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12 }}>Enrollment Date</Text>
                <div>
                  <Text>
                    {dayjs(selectedEnrollment.enrollmentDate).format("MMMM D, YYYY")}
                  </Text>
                </div>
              </div>
            </div>

            {/* Address */}
            {selectedEnrollment.address && (
              <>
                <Title level={5} style={{ marginBottom: 16, color: "#334155" }}>
                  Address
                </Title>
                <Text>
                  {[
                    selectedEnrollment.address,
                    selectedEnrollment.city,
                    selectedEnrollment.state,
                    selectedEnrollment.pincode,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </Text>
              </>
            )}

            {/* Message */}
            {selectedEnrollment.message && (
              <div style={{ marginTop: 24 }}>
                <Title level={5} style={{ marginBottom: 8, color: "#334155" }}>
                  Message
                </Title>
                <div
                  style={{
                    padding: 12,
                    background: "#f8fafc",
                    borderRadius: 8,
                    fontSize: 14,
                  }}
                >
                  {selectedEnrollment.message}
                </div>
              </div>
            )}

            {/* Rejection Reason */}
            {selectedEnrollment.rejectionReason && (
              <div style={{ marginTop: 24 }}>
                <Title level={5} style={{ marginBottom: 8, color: "#ef4444" }}>
                  Rejection Reason
                </Title>
                <div
                  style={{
                    padding: 12,
                    background: "rgba(239, 68, 68, 0.1)",
                    borderRadius: 8,
                    fontSize: 14,
                    color: "#dc2626",
                  }}
                >
                  {selectedEnrollment.rejectionReason}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Approve/Reject Modal */}
      <Modal
        title={
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {actionType === "APPROVED" ? (
              <CheckCircleOutlined style={{ color: "#10b981" }} />
            ) : (
              <CloseCircleOutlined style={{ color: "#ef4444" }} />
            )}
            <span>{actionType === "APPROVED" ? "Approve" : "Reject"} Enrollment</span>
          </div>
        }
        open={actionModalOpen}
        onCancel={() => setActionModalOpen(false)}
        onOk={handleSubmitAction}
        okText={actionType === "APPROVED" ? "Approve" : "Reject"}
        okButtonProps={{
          danger: actionType === "REJECTED",
          loading: updateStatusMutation.isPending,
          style:
            actionType === "APPROVED"
              ? {
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  border: "none",
                }
              : {},
        }}
      >
        {selectedEnrollment && (
          <div style={{ padding: "16px 0" }}>
            <Text>
              {actionType === "APPROVED"
                ? `Are you sure you want to approve the enrollment for "${selectedEnrollment.studentName}"?`
                : `Are you sure you want to reject the enrollment for "${selectedEnrollment.studentName}"?`}
            </Text>
            <div style={{ marginTop: 16 }}>
              <Text type="secondary" style={{ display: "block", marginBottom: 8 }}>
                {actionType === "APPROVED" ? "Notes (optional)" : "Rejection Reason"}
              </Text>
              <TextArea
                rows={3}
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder={
                  actionType === "APPROVED"
                    ? "Add any notes..."
                    : "Please provide a reason for rejection..."
                }
              />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};

export default EnrollmentsTable;

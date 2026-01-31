// src/features/organizer/components/EditRequestModal.jsx
import { Modal, Descriptions, Tag, Alert } from "antd";
import dayjs from "dayjs";

const EditRequestModal = ({ open, onClose, request }) => {
  if (!request) return null;

  const getStatusColor = (status) => {
    const colors = {
      pending: "orange",
      approved: "green",
      rejected: "red",
    };
    return colors[status] || "default";
  };

  return (
    <Modal
      title="Edit Request Details"
      open={open}
      onCancel={onClose}
      footer={null}
      width={600}
    >
      <Descriptions column={1} bordered>
        <Descriptions.Item label="Event">
          {request.event?.eventName || "N/A"}
        </Descriptions.Item>
        <Descriptions.Item label="Event Status">
          {request.event?.eventStatus || "N/A"}
        </Descriptions.Item>
        <Descriptions.Item label="Request Status">
          <Tag color={getStatusColor(request.status?.toLowerCase())}>
            {request.status?.toUpperCase()}
          </Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Submitted On">
          {dayjs(request.createdAt).format("MMM DD, YYYY HH:mm")}
        </Descriptions.Item>
        <Descriptions.Item label="Message">
          {request.message || "-"}
        </Descriptions.Item>
      </Descriptions>

      {request.status?.toUpperCase() === "APPROVED" && (
        <Alert
          message="Request Approved"
          description="Your changes have been applied to the event."
          type="success"
          showIcon
          style={{ marginTop: 16 }}
        />
      )}

      {request.status?.toUpperCase() === "REJECTED" && (
        <Alert
          message="Request Rejected"
          description={
            request.adminRemarks || "Your request was rejected by the admin."
          }
          type="error"
          showIcon
          style={{ marginTop: 16 }}
        />
      )}

      {request.status?.toUpperCase() === "PENDING" && (
        <Alert
          message="Pending Review"
          description="Your request is awaiting admin review."
          type="warning"
          showIcon
          style={{ marginTop: 16 }}
        />
      )}
    </Modal>
  );
};

export default EditRequestModal;

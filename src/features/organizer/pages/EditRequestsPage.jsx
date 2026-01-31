// src/features/organizer/pages/EditRequestsPage.jsx
import { Table, Tag, Button, Space, Modal, message } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import { useState } from "react";
import PageHeader from "../../../components/shared/PageHeader";
import EditRequestModal from "../components/EditRequestModal";
import useEditRequests from "../hooks/useEditRequests";
import dayjs from "dayjs";
import EmptyState from "../../../components/shared/EmptyState";

const EditRequestsPage = () => {
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const { requests, isLoading } = useEditRequests();

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setModalOpen(true);
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: "orange",
      approved: "green",
      rejected: "red",
    };
    return colors[status?.toLowerCase()] || "default";
  };

  const columns = [
    {
      title: "Event",
      dataIndex: ["event", "eventName"],
      key: "event",
      render: (text) => text || "N/A",
    },
    {
      title: "Message",
      dataIndex: "message",
      key: "message",
      ellipsis: true,
      render: (text) => text || "-",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => (
        <Tag color={getStatusColor(status)}>{status?.toUpperCase()}</Tag>
      ),
    },
    {
      title: "Submitted",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Button
          size="small"
          icon={<EyeOutlined />}
          onClick={() => handleViewDetails(record)}
        >
          View
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Edit Requests"
        subtitle="Track your event modification requests"
      />

      {!isLoading && requests.length === 0 ? (
        <EmptyState description="No edit requests found" />
      ) : (
        <Table
          columns={columns}
          dataSource={requests}
          loading={isLoading}
          rowKey="requestId"
          pagination={{
            pageSize: 10,
            showTotal: (total) => `Total ${total} requests`,
          }}
        />
      )}

      <EditRequestModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedRequest(null);
        }}
        request={selectedRequest}
      />
    </>
  );
};

export default EditRequestsPage;

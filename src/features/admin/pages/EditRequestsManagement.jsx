// src/features/admin/pages/EditRequestsManagement.jsx
import { useState } from "react";
import { Card, Select, Space, Tag, Table, Button, Modal, message, Tooltip } from "antd";
import { CheckOutlined, CloseOutlined, EditOutlined, EyeOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import adminService from "../../../api/services/admin.service";
import { formatDate } from "../../../lib/formatters";

const { Option } = Select;

const EditRequestsManagement = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    status: "",
    page: 1,
    limit: 10,
  });

  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["admin-edit-requests", filters],
    queryFn: () => adminService.getEditRequests(filters),
  });

  const handleRequestMutation = useMutation({
    mutationFn: ({ id, status }) =>
      adminService.handleEditRequest(id, { status }),
    onSuccess: () => {
      message.success("Edit request processed successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-edit-requests"] });
    },
    onError: (error) => {
      message.error(error.response?.data?.message || error.message || "Failed to process request");
    },
  });

  const handleApprove = (record) => {
    Modal.confirm({
      title: "Approve Edit Request",
      content: (
        <div>
          <p>You are approving the following request:</p>
          <p><strong>Event:</strong> {record.event?.eventName}</p>
          <p><strong>Organizer's Request:</strong> {record.message}</p>
          <p style={{ marginTop: 16 }}>
            After approving, you can edit the event from the Events Management page.
          </p>
        </div>
      ),
      okText: "Approve Request",
      okType: "primary",
      onOk: () => {
        handleRequestMutation.mutate({
          id: record.requestId,
          status: "APPROVED",
        });
      },
    });
  };

  const handleReject = (record) => {
    Modal.confirm({
      title: "Reject Edit Request",
      content: (
        <div>
          <p>You are rejecting the following request:</p>
          <p><strong>Event:</strong> {record.event?.eventName}</p>
          <p><strong>Organizer's Request:</strong> {record.message}</p>
          <p style={{ marginTop: 16 }}>
            The organizer will be notified that their request was rejected.
          </p>
        </div>
      ),
      okText: "Reject Request",
      okType: "danger",
      onOk: () => {
        handleRequestMutation.mutate({
          id: record.requestId,
          status: "REJECTED",
        });
      },
    });
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value, page: 1 });
  };

  const columns = [
    {
      title: "Request ID",
      dataIndex: "requestId",
      key: "requestId",
    },
    {
      title: "Event Name",
      dataIndex: "eventName",
      key: "eventName",
      render: (_, record) => record.event?.eventName || "N/A",
    },
    {
      title: "Organizer",
      dataIndex: "organizerName",
      key: "organizerName",
      render: (_, record) => record.organizer?.fullName || "N/A",
    },
    {
      title: "Message",
      dataIndex: "message",
      key: "message",
      ellipsis: true,
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        const colors = {
          PENDING: "orange",
          APPROVED: "green",
          REJECTED: "red",
        };
        return <Tag color={colors[status?.toUpperCase()] || "default"}>{status}</Tag>;
      },
    },
    {
      title: "Created",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => formatDate(date),
    },
    {
      title: "Actions",
      key: "actions",
      width: 280,
      render: (_, record) => {
        const isPending = record.status?.toUpperCase() === "PENDING";
        return (
          <Space wrap>
            <Tooltip title="View Event">
              <Button
                size="small"
                icon={<EyeOutlined />}
                onClick={() => navigate(`/events/${record.event?.eventId}`)}
              />
            </Tooltip>
            <Tooltip title="Edit Event">
              <Button
                size="small"
                icon={<EditOutlined />}
                onClick={() => navigate(`/admin/events?edit=${record.event?.eventId}`)}
              />
            </Tooltip>
            {isPending && (
              <>
                <Button
                  type="primary"
                  size="small"
                  icon={<CheckOutlined />}
                  onClick={() => handleApprove(record)}
                  loading={handleRequestMutation.isPending}
                >
                  Approve
                </Button>
                <Button
                  danger
                  size="small"
                  icon={<CloseOutlined />}
                  onClick={() => handleReject(record)}
                  loading={handleRequestMutation.isPending}
                >
                  Reject
                </Button>
              </>
            )}
          </Space>
        );
      },
    },
  ];

  // Extract requests from response (axios interceptor unwraps response.data)
  const requests = data?.data || data?.requests || [];
  const pagination = data?.pagination || {};
  const pendingCount = requests.filter((r) => r.status?.toUpperCase() === "PENDING").length || 0;

  return (
    <>
      <PageHeader
        title="Edit Requests Management"
        subtitle="Review and process organizer edit/delete requests"
        extra={
          pendingCount > 0 && (
            <Tag color="orange">
              {pendingCount} Pending Request{pendingCount !== 1 ? "s" : ""}
            </Tag>
          )
        }
      />

      <Card>
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          {/* Filters */}
          <Select
            placeholder="Filter by status"
            allowClear
            style={{ width: 200 }}
            onChange={(value) => handleFilterChange("status", value)}
          >
            <Option value="PENDING">Pending</Option>
            <Option value="APPROVED">Approved</Option>
            <Option value="REJECTED">Rejected</Option>
          </Select>

          {/* Table */}
          <Table
            dataSource={requests}
            columns={columns}
            rowKey="requestId"
            loading={isLoading}
            pagination={{
              current: filters.page,
              pageSize: filters.limit,
              total: pagination?.total || 0,
              onChange: (page, pageSize) => {
                setFilters({ ...filters, page, limit: pageSize });
              },
            }}
          />
        </Space>
      </Card>
    </>
  );
};

export default EditRequestsManagement;

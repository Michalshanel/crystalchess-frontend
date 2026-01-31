// src/features/admin/pages/AuditLogsPage.jsx
import { useState } from "react";
import {
  Card,
  Select,
  DatePicker,
  Space,
  Button,
  Row,
  Col,
  Typography,
  message,
} from "antd";
import {
  DownloadOutlined,
  FilterOutlined,
  ReloadOutlined,
  HistoryOutlined,
} from "@ant-design/icons";
import PageHeader from "../../../components/shared/PageHeader";
import { AuditLogTimeline } from "../components/AuditLogTimeline";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import adminService from "../../../api/services/admin.service";
import { AUDIT_ENTITY_TYPES } from "../../../lib/constants";

const { RangePicker } = DatePicker;
const { Text } = Typography;

const AUDIT_ACTIONS = {
  CREATE: "create",
  UPDATE: "update",
  DELETE: "delete",
  APPROVE: "approve",
  REJECT: "reject",
  LOGIN: "login",
  LOGOUT: "logout",
  STATUS_CHANGE: "status_change",
};

const AuditLogsPage = () => {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState({
    entityType: undefined,
    action: undefined,
    startDate: "",
    endDate: "",
    page: 1,
    limit: 20,
  });

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["audit-logs", filters],
    queryFn: () => adminService.getAuditLogs(filters),
  });

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value, page: 1 });
  };

  const handleDateRangeChange = (dates) => {
    if (dates) {
      setFilters({
        ...filters,
        startDate: dates[0].format("YYYY-MM-DD"),
        endDate: dates[1].format("YYYY-MM-DD"),
        page: 1,
      });
    } else {
      setFilters({ ...filters, startDate: "", endDate: "", page: 1 });
    }
  };

  const handleClearFilters = () => {
    setFilters({
      entityType: undefined,
      action: undefined,
      startDate: "",
      endDate: "",
      page: 1,
      limit: 20,
    });
  };

  const handleRefresh = () => {
    queryClient.invalidateQueries(["audit-logs"]);
  };

  const handleExport = async () => {
    try {
      message.loading({ content: "Exporting audit logs...", key: "export" });
      const blob = await adminService.exportAuditLogs(filters);
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `audit-logs-${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      message.success({ content: "Export completed!", key: "export" });
    } catch {
      message.error({ content: "Failed to export audit logs", key: "export" });
    }
  };

  const hasActiveFilters =
    filters.entityType || filters.action || filters.startDate || filters.endDate;

  return (
    <>
      <PageHeader
        title="Audit Logs"
        subtitle="Track all administrative actions and system changes"
      />

      <Card
        style={{
          borderRadius: 16,
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
        }}
      >
        {/* Filters Section */}
        <div
          style={{
            padding: "16px 20px",
            background: "#f8fafc",
            borderRadius: 12,
            marginBottom: 24,
          }}
        >
          <Row gutter={[16, 16]} align="middle">
            <Col xs={24} sm={24} md={16} lg={18}>
              <Space wrap size="middle">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    color: "#64748b",
                  }}
                >
                  <FilterOutlined />
                  <Text strong style={{ color: "#334155" }}>
                    Filters:
                  </Text>
                </div>
                <Select
                  placeholder="Entity Type"
                  allowClear
                  value={filters.entityType}
                  style={{ width: 160 }}
                  onChange={(value) => handleFilterChange("entityType", value)}
                  options={Object.entries(AUDIT_ENTITY_TYPES).map(
                    ([key, value]) => ({
                      label: key.charAt(0) + key.slice(1).toLowerCase(),
                      value: value,
                    })
                  )}
                />
                <Select
                  placeholder="Action Type"
                  allowClear
                  value={filters.action}
                  style={{ width: 160 }}
                  onChange={(value) => handleFilterChange("action", value)}
                  options={Object.entries(AUDIT_ACTIONS).map(([key, value]) => ({
                    label: key.charAt(0) + key.slice(1).toLowerCase().replace("_", " "),
                    value: value,
                  }))}
                />
                <RangePicker
                  onChange={handleDateRangeChange}
                  style={{ borderRadius: 8 }}
                />
                {hasActiveFilters && (
                  <Button
                    type="text"
                    onClick={handleClearFilters}
                    style={{ color: "#64748b" }}
                  >
                    Clear all
                  </Button>
                )}
              </Space>
            </Col>
            <Col xs={24} sm={24} md={8} lg={6}>
              <Space
                style={{
                  width: "100%",
                  justifyContent: "flex-end",
                }}
              >
                <Button
                  icon={<ReloadOutlined spin={isFetching} />}
                  onClick={handleRefresh}
                  style={{ borderRadius: 8 }}
                >
                  Refresh
                </Button>
                <Button
                  type="primary"
                  icon={<DownloadOutlined />}
                  onClick={handleExport}
                  style={{
                    borderRadius: 8,
                    background:
                      "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                    border: "none",
                  }}
                >
                  Export
                </Button>
              </Space>
            </Col>
          </Row>
        </div>

        {/* Activity Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 16,
          }}
        >
          <HistoryOutlined style={{ fontSize: 18, color: "#6366f1" }} />
          <Text strong style={{ fontSize: 16, color: "#334155" }}>
            Activity Timeline
          </Text>
        </div>

        {/* Audit Timeline */}
        <AuditLogTimeline
          logs={data?.logs || data?.data || []}
          loading={isLoading}
          pagination={{
            current: filters.page,
            pageSize: filters.limit,
            total: data?.pagination?.total || data?.total || 0,
            onChange: (page) => setFilters({ ...filters, page }),
          }}
        />
      </Card>
    </>
  );
};

export default AuditLogsPage;

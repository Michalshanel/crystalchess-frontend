// src/features/admin/pages/EnrollmentsManagement.jsx
import { useState } from "react";
import {
  Card,
  Input,
  Select,
  Space,
  Tag,
  Row,
  Col,
  Button,
  Typography,
} from "antd";
import {
  SearchOutlined,
  FilterOutlined,
  ReloadOutlined,
  FormOutlined,
} from "@ant-design/icons";
import PageHeader from "../../../components/shared/PageHeader";
import EnrollmentsTable from "../components/EnrollmentsTable";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import enrollmentService from "../../../api/services/enrollment.service";
import { ENROLLMENT_STATUS } from "../../../lib/constants";

const { Search } = Input;
const { Text } = Typography;

const STATUS_OPTIONS = [
  { label: "Pending", value: "pending" },
  { label: "Approved", value: "approved" },
  { label: "Rejected", value: "rejected" },
  { label: "Cancelled", value: "cancelled" },
];

const EnrollmentsManagement = () => {
  const queryClient = useQueryClient();
  const [filters, setFilters] = useState({
    search: "",
    enrollmentStatus: undefined,
    page: 1,
    limit: 10,
  });

  const { data, isLoading, isFetching, refetch } = useQuery({
    queryKey: ["admin-enrollments", filters],
    queryFn: () => enrollmentService.getEnrollments(filters),
  });

  const handleSearch = (value) => {
    setFilters({ ...filters, search: value, page: 1 });
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value, page: 1 });
  };

  const handleTableChange = (pagination) => {
    setFilters({
      ...filters,
      page: pagination.current,
      limit: pagination.pageSize,
    });
  };

  const handleClearFilters = () => {
    setFilters({
      search: "",
      enrollmentStatus: undefined,
      page: 1,
      limit: 10,
    });
  };

  const handleRefresh = () => {
    queryClient.invalidateQueries(["admin-enrollments"]);
  };

  const pendingCount =
    data?.enrollments?.filter(
      (e) => e.enrollmentStatus?.toUpperCase() === "PENDING"
    ).length || 0;

  const hasActiveFilters = filters.search || filters.enrollmentStatus;

  return (
    <>
      <PageHeader
        title="Enrollments Management"
        subtitle="Review and manage class enrollment requests"
        extra={
          pendingCount > 0 && (
            <Tag
              color="orange"
              style={{
                padding: "4px 12px",
                borderRadius: 20,
                fontSize: 13,
              }}
            >
              {pendingCount} Pending Request{pendingCount !== 1 ? "s" : ""}
            </Tag>
          )
        }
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
            marginBottom: 16,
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
                <Search
                  placeholder="Search by name, email, phone..."
                  allowClear
                  onSearch={handleSearch}
                  style={{ width: 300 }}
                  prefix={<SearchOutlined style={{ color: "#94a3b8" }} />}
                />
                <Select
                  placeholder="Status"
                  allowClear
                  value={filters.enrollmentStatus}
                  style={{ width: 150 }}
                  onChange={(value) => handleFilterChange("enrollmentStatus", value)}
                  options={STATUS_OPTIONS}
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
              <Space style={{ width: "100%", justifyContent: "flex-end" }}>
                <Button
                  icon={<ReloadOutlined spin={isFetching} />}
                  onClick={handleRefresh}
                  style={{ borderRadius: 8 }}
                >
                  Refresh
                </Button>
              </Space>
            </Col>
          </Row>
        </div>

        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 8,
          }}
        >
          <FormOutlined style={{ fontSize: 18, color: "#6366f1" }} />
          <Text strong style={{ fontSize: 16, color: "#334155" }}>
            Enrollment Requests
          </Text>
          <Tag style={{ marginLeft: 8, borderRadius: 12 }}>
            {data?.pagination?.total || 0} total
          </Tag>
        </div>

        {/* Enrollments Table */}
        <EnrollmentsTable
          data={data?.enrollments || []}
          loading={isLoading}
          pagination={{
            current: filters.page,
            pageSize: filters.limit,
            total: data?.pagination?.total || 0,
          }}
          onChange={handleTableChange}
          onRefresh={refetch}
        />
      </Card>
    </>
  );
};

export default EnrollmentsManagement;

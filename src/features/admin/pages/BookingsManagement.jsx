// src/features/admin/pages/BookingsManagement.jsx
import { useState } from "react";
import { Card, Input, Select, Space, DatePicker, Row, Col, Statistic, Table, Tag, Button, Tooltip, message } from "antd";
import { SearchOutlined, EyeOutlined, CalendarOutlined, TeamOutlined, DollarOutlined, DownloadOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import { useQuery } from "@tanstack/react-query";
import adminService from "../../../api/services/admin.service";
import { BOOKING_STATUS, PAYMENT_STATUS } from "../../../lib/constants";
import dayjs from "dayjs";

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;

const BookingsManagement = () => {
  const navigate = useNavigate();
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [filters, setFilters] = useState({
    search: "",
    bookingStatus: "",
    paymentStatus: "",
    startDate: "",
    endDate: "",
    page: 1,
    limit: 10,
  });

  // Fetch all events for the event selector
  const { data: eventsData } = useQuery({
    queryKey: ["admin-events-list"],
    queryFn: () => adminService.getAdminEvents({ limit: 100 }),
  });

  // Fetch bookings with optional event filter
  const { data: bookingsData, isLoading } = useQuery({
    queryKey: ["admin-bookings", filters, selectedEventId],
    queryFn: () => adminService.getAllBookings({
      ...filters,
      eventId: selectedEventId || undefined
    }),
  });

  const events = eventsData?.data || [];
  const bookings = bookingsData?.bookings || [];
  const pagination = bookingsData?.pagination || {};

  // Calculate stats
  const totalBookings = pagination.total || 0;
  const confirmedBookings = bookings.filter(b => b.bookingStatus === "CONFIRMED").length;
  const totalRevenue = bookings.reduce((sum, b) => sum + Number(b.amountPaid || 0), 0);

  // Get selected event details
  const selectedEvent = selectedEventId
    ? events.find(e => e.eventId === selectedEventId)
    : null;

  const handleSearch = (value) => {
    setFilters({ ...filters, search: value, page: 1 });
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value, page: 1 });
  };

  const handleEventChange = (eventId) => {
    setSelectedEventId(eventId || null);
    setFilters({ ...filters, page: 1 });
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

  const handleTableChange = (paginationConfig) => {
    setFilters({
      ...filters,
      page: paginationConfig.current,
      limit: paginationConfig.pageSize,
    });
  };

  // Download bookings as CSV
  const handleDownload = async () => {
    try {
      setExporting(true);
      const response = await adminService.exportBookings({
        eventId: selectedEventId || undefined,
        bookingStatus: filters.bookingStatus || undefined,
        paymentStatus: filters.paymentStatus || undefined,
        startDate: filters.startDate || undefined,
        endDate: filters.endDate || undefined,
      });

      // Create download link
      const blob = new Blob([response], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = selectedEventId
        ? `bookings_${selectedEvent?.eventName?.replace(/\s+/g, "_") || selectedEventId}.csv`
        : "all_bookings.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      message.success("Bookings exported successfully!");
    } catch (error) {
      message.error("Failed to export bookings");
      console.error("Export error:", error);
    } finally {
      setExporting(false);
    }
  };

  // Status color mappings
  const getBookingStatusColor = (status) => {
    const colors = {
      PENDING: "orange",
      CONFIRMED: "green",
      CANCELLED: "red",
      COMPLETED: "blue",
    };
    return colors[status] || "default";
  };

  const getPaymentStatusColor = (status) => {
    const colors = {
      PENDING: "orange",
      PAID: "green",
      FAILED: "red",
      REFUNDED: "purple",
    };
    return colors[status] || "default";
  };

  const columns = [
    {
      title: "Booking Ref",
      dataIndex: "bookingReference",
      key: "bookingReference",
      width: 140,
      render: (text) => (
        <span style={{ fontFamily: "monospace", fontWeight: 500 }}>{text}</span>
      ),
    },
    {
      title: "User",
      dataIndex: "user",
      key: "user",
      width: 180,
      render: (user) => (
        <div>
          <div style={{ fontWeight: 500 }}>{user?.fullName || "N/A"}</div>
          <div style={{ fontSize: 12, color: "#999" }}>{user?.email}</div>
        </div>
      ),
    },
    ...(!selectedEventId ? [{
      title: "Event",
      dataIndex: "event",
      key: "event",
      width: 180,
      ellipsis: true,
      render: (event) => (
        <div>
          <div>{event?.eventName || "N/A"}</div>
          <div style={{ fontSize: 12, color: "#999" }}>{event?.location}</div>
        </div>
      ),
    }] : []),
    {
      title: "Participants",
      dataIndex: "participants",
      key: "participants",
      width: 100,
      align: "center",
      render: (participants) => (
        <Tag color="blue">{participants?.length || 0}</Tag>
      ),
    },
    {
      title: "Amount",
      dataIndex: "amountPaid",
      key: "amount",
      width: 100,
      render: (amount) => (
        <span style={{ fontWeight: 500 }}>₹{Number(amount || 0).toLocaleString()}</span>
      ),
    },
    {
      title: "Booking Status",
      dataIndex: "bookingStatus",
      key: "bookingStatus",
      width: 120,
      render: (status) => (
        <Tag color={getBookingStatusColor(status)}>
          {status?.replace(/_/g, " ")}
        </Tag>
      ),
    },
    {
      title: "Payment",
      dataIndex: "paymentStatus",
      key: "paymentStatus",
      width: 100,
      render: (status) => (
        <Tag color={getPaymentStatusColor(status)}>
          {status?.replace(/_/g, " ")}
        </Tag>
      ),
    },
    {
      title: "Booked On",
      dataIndex: "bookingDate",
      key: "bookingDate",
      width: 110,
      render: (date) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Actions",
      key: "actions",
      width: 80,
      fixed: "right",
      render: (_, record) => (
        <Tooltip title="View Event">
          <Button
            size="small"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/events/${record.event?.eventId}`)}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Bookings Management"
        subtitle="View and manage tournament bookings by event"
        extra={
          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={handleDownload}
            loading={exporting}
          >
            {selectedEventId ? "Export Event Bookings" : "Export All Bookings"}
          </Button>
        }
      />

      {/* Event Selector Card */}
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} md={12}>
            <div style={{ marginBottom: 8, fontWeight: 500 }}>Select Event</div>
            <Select
              placeholder="All Events"
              allowClear
              showSearch
              style={{ width: "100%" }}
              value={selectedEventId}
              onChange={handleEventChange}
              optionFilterProp="children"
              filterOption={(input, option) =>
                option.children.toLowerCase().includes(input.toLowerCase())
              }
            >
              {events.map((event) => (
                <Option key={event.eventId} value={event.eventId}>
                  {event.eventName} - {event.location} ({event.currentBookings || 0} bookings)
                </Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} md={12}>
            {selectedEvent && (
              <Card size="small" style={{ background: "#f5f5f5" }}>
                <Row gutter={16}>
                  <Col span={8}>
                    <Statistic
                      title="Event Date"
                      value={selectedEvent.eventDates?.[0] ? dayjs(selectedEvent.eventDates[0]).format("MMM DD") : "TBD"}
                      prefix={<CalendarOutlined />}
                      valueStyle={{ fontSize: 16 }}
                    />
                  </Col>
                  <Col span={8}>
                    <Statistic
                      title="Capacity"
                      value={`${selectedEvent.currentBookings || 0}/${selectedEvent.maxCapacity || '∞'}`}
                      prefix={<TeamOutlined />}
                      valueStyle={{ fontSize: 16 }}
                    />
                  </Col>
                  <Col span={8}>
                    <Statistic
                      title="Entry Fee"
                      value={selectedEvent.entryFee || 0}
                      prefix="₹"
                      valueStyle={{ fontSize: 16 }}
                    />
                  </Col>
                </Row>
              </Card>
            )}
          </Col>
        </Row>
      </Card>

      {/* Stats Overview */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Total Bookings"
              value={totalBookings}
              prefix={<TeamOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Confirmed"
              value={confirmedBookings}
              valueStyle={{ color: "#52c41a" }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title="Revenue (This Page)"
              value={totalRevenue}
              prefix={<DollarOutlined />}
              precision={0}
              valueStyle={{ color: "#1890ff" }}
            />
          </Card>
        </Col>
      </Row>

      {/* Filters and Table */}
      <Card>
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          {/* Filters */}
          <Space wrap>
            <Search
              placeholder="Search by booking ref or user..."
              allowClear
              onSearch={handleSearch}
              style={{ width: 280 }}
              prefix={<SearchOutlined />}
            />
            <Select
              placeholder="Booking Status"
              allowClear
              style={{ width: 140 }}
              onChange={(value) => handleFilterChange("bookingStatus", value)}
            >
              {Object.keys(BOOKING_STATUS).map((key) => (
                <Option key={key} value={BOOKING_STATUS[key]}>
                  {key}
                </Option>
              ))}
            </Select>
            <Select
              placeholder="Payment Status"
              allowClear
              style={{ width: 140 }}
              onChange={(value) => handleFilterChange("paymentStatus", value)}
            >
              {Object.keys(PAYMENT_STATUS).map((key) => (
                <Option key={key} value={PAYMENT_STATUS[key]}>
                  {key}
                </Option>
              ))}
            </Select>
            <RangePicker onChange={handleDateRangeChange} />
          </Space>

          {/* Bookings Table */}
          <Table
            columns={columns}
            dataSource={bookings}
            loading={isLoading}
            rowKey="bookingId"
            pagination={{
              current: filters.page,
              pageSize: filters.limit,
              total: pagination.total || 0,
              showSizeChanger: true,
              showTotal: (total) => `Total ${total} bookings`,
              pageSizeOptions: ["10", "20", "50", "100"],
            }}
            onChange={handleTableChange}
            scroll={{ x: 1100 }}
            size="middle"
          />
        </Space>
      </Card>
    </>
  );
};

export default BookingsManagement;

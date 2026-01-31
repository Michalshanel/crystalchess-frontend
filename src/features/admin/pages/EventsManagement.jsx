// src/features/admin/pages/EventsManagement.jsx
import { useState } from "react";
import { Card, Input, Select, Space } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import PageHeader from "../../../components/shared/PageHeader";
import EventsTable from "../components/EventsTable";
import EditEventModal from "../components/EditEventModal";
import useAdminEvents from "../hooks/useAdminEvents";
import { EVENT_STATUS, EVENT_TYPES } from "../../../lib/constants";

const { Search } = Input;
const { Option } = Select;

const EventsManagement = () => {
  const [filters, setFilters] = useState({
    search: "",
    eventStatus: "",
    eventType: "",
    page: 1,
    limit: 10,
  });
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const { data, events, isLoading, refetch, deleteEvent } = useAdminEvents(filters);

  const handleEditEvent = (event) => {
    setSelectedEvent(event);
    setEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setEditModalOpen(false);
    setSelectedEvent(null);
  };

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

  return (
    <>
      <PageHeader
        title="Events Management"
        subtitle="Manage all events and moderate content"
      />

      <Card>
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          {/* Filters */}
          <Space wrap>
            <Search
              placeholder="Search events..."
              allowClear
              onSearch={handleSearch}
              style={{ width: 300 }}
              prefix={<SearchOutlined />}
            />
            <Select
              placeholder="Event Status"
              allowClear
              style={{ width: 150 }}
              onChange={(value) => handleFilterChange("eventStatus", value)}
            >
              <Option value={EVENT_STATUS.UPCOMING}>Upcoming</Option>
              <Option value={EVENT_STATUS.IN_PROGRESS}>In Progress</Option>
              <Option value={EVENT_STATUS.COMPLETED}>Completed</Option>
              <Option value={EVENT_STATUS.CANCELLED}>Cancelled</Option>
            </Select>
            <Select
              placeholder="Event Type"
              allowClear
              style={{ width: 180 }}
              onChange={(value) => handleFilterChange("eventType", value)}
            >
              {Object.keys(EVENT_TYPES).map((key) => (
                <Option key={key} value={EVENT_TYPES[key]}>
                  {key.replace(/_/g, " ")}
                </Option>
              ))}
            </Select>
          </Space>

          {/* Events Table */}
          <EventsTable
            events={events || []}
            loading={isLoading}
            pagination={{
              current: filters.page,
              pageSize: filters.limit,
              total: data?.pagination?.total || 0,
            }}
            onChange={handleTableChange}
            onRefresh={refetch}
            onDeleteEvent={deleteEvent}
            onEditEvent={handleEditEvent}
          />
        </Space>
      </Card>

      {/* Edit Event Modal */}
      <EditEventModal
        open={editModalOpen}
        event={selectedEvent}
        onClose={handleCloseEditModal}
      />
    </>
  );
};

export default EventsManagement;

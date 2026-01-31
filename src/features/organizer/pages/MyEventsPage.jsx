// src/features/organizer/pages/MyEventsPage.jsx
import { Button, Input, Select } from "antd";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../../components/shared/PageHeader";
import EventTable from "../components/EventTable";
import useOrganizerEvents from "../hooks/useOrganizerEvents";
import EmptyState from "../../../components/shared/EmptyState";

const { Option } = Select;

const MyEventsPage = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ search: "", status: "" });
  const { events, isLoading } = useOrganizerEvents(filters);

  const handleSearch = (value) => {
    setFilters({ ...filters, search: value });
  };

  const handleStatusChange = (value) => {
    setFilters({ ...filters, status: value });
  };

  return (
    <>
      <PageHeader
        title="My Events"
        subtitle="Manage all your tournament events"
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate("/organizer/create-event")}
          >
            Create New Event
          </Button>
        }
      />

      <div style={{ marginBottom: 24, display: "flex", gap: 16 }}>
        <Input
          placeholder="Search events..."
          prefix={<SearchOutlined />}
          onChange={(e) => handleSearch(e.target.value)}
          style={{ width: 300 }}
        />
        <Select
          placeholder="Filter by status"
          style={{ width: 200 }}
          onChange={handleStatusChange}
          allowClear
        >
          <Option value="UPCOMING">Upcoming</Option>
          <Option value="IN_PROGRESS">In Progress</Option>
          <Option value="COMPLETED">Completed</Option>
          <Option value="CANCELLED">Cancelled</Option>
        </Select>
      </div>

      {!isLoading && events.length === 0 ? (
        <EmptyState
          description="No events found"
          actionText="Create Your First Event"
          onAction={() => navigate("/organizer/create-event")}
        />
      ) : (
        <EventTable events={events} loading={isLoading} />
      )}
    </>
  );
};

export default MyEventsPage;

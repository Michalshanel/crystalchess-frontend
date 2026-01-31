// src/features/events/components/EventFilters.jsx
import { Card, Select, Radio, Button, Divider, Typography } from "antd";
import { FilterOutlined } from "@ant-design/icons";
import { useState } from "react";

const { Title } = Typography;
const { Option } = Select;

const EventFilters = ({ onFilterChange }) => {
  const [filters, setFilters] = useState({
    category: "",
    status: "",
    sortBy: "startDate",
  });

  const handleChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters = { category: "", status: "", sortBy: "startDate" };
    setFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  return (
    <Card
      title={
        <div style={{ display: "flex", alignItems: "center" }}>
          <FilterOutlined style={{ marginRight: 8 }} />
          Filters
        </div>
      }
      extra={
        <Button type="link" onClick={handleReset} size="small">
          Reset
        </Button>
      }
    >
      <div style={{ marginBottom: 24 }}>
        <Title level={5}>Category</Title>
        <Select
          style={{ width: "100%" }}
          placeholder="Select category"
          value={filters.category || undefined}
          onChange={(value) => handleChange("category", value)}
          allowClear
        >
          <Option value="rapid">Rapid</Option>
          <Option value="blitz">Blitz</Option>
          <Option value="classical">Classical</Option>
          <Option value="bullet">Bullet</Option>
        </Select>
      </div>

      <div style={{ marginBottom: 24 }}>
        <Title level={5}>Status</Title>
        <Radio.Group
          value={filters.status}
          onChange={(e) => handleChange("status", e.target.value)}
          style={{ width: "100%" }}
        >
          <Radio.Button
            value=""
            style={{ width: "33.33%", textAlign: "center" }}
          >
            All
          </Radio.Button>
          <Radio.Button
            value="upcoming"
            style={{ width: "33.33%", textAlign: "center" }}
          >
            Upcoming
          </Radio.Button>
          <Radio.Button
            value="ongoing"
            style={{ width: "33.33%", textAlign: "center" }}
          >
            Ongoing
          </Radio.Button>
        </Radio.Group>
      </div>

      <Divider />

      <div>
        <Title level={5}>Sort By</Title>
        <Select
          style={{ width: "100%" }}
          value={filters.sortBy}
          onChange={(value) => handleChange("sortBy", value)}
        >
          <Option value="startDate">Start Date</Option>
          <Option value="prizePool">Prize Pool</Option>
          <Option value="registrationDeadline">Registration Deadline</Option>
          <Option value="createdAt">Recently Added</Option>
        </Select>
      </div>
    </Card>
  );
};

export default EventFilters;

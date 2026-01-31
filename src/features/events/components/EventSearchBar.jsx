// src/features/events/components/EventSearchBar.jsx
import { Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useState } from "react";
import useDebounce from "../../../hooks/useDebounce";
import { useEffect } from "react";

const EventSearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    onSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, onSearch]);

  return (
    <Input
      size="large"
      placeholder="Search tournaments by name, location, or organizer..."
      prefix={<SearchOutlined />}
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      allowClear
      style={{
        borderRadius: 8,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    />
  );
};

export default EventSearchBar;

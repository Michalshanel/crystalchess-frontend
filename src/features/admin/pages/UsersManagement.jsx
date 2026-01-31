import { Input, Select, Space } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useState } from "react";

import PageHeader from "../../../components/shared/PageHeader";
import UsersTable from "../components/UsersTable";
import EditUserModal from "../components/EditUserModal";
import useUsers from "../hooks/useUsers";

const { Option } = Select;

const UsersManagement = () => {
  const [filters, setFilters] = useState({ search: "", role: "" });

  const { users, isLoading, updateUser, approveOrganizer } = useUsers(filters);

  // Modal State
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditOpen, setIsEditOpen] = useState(false);

  // Search + Filter
  const handleSearch = (value) => {
    setFilters({ ...filters, search: value });
  };

  const handleRoleFilter = (value) => {
    setFilters({ ...filters, role: value });
  };

  // Edit Handler
  const handleEdit = (user) => {
    setSelectedUser(user);
    setIsEditOpen(true);
  };

  return (
    <>
      <PageHeader
        title="User Management"
        subtitle="Manage all platform users"
      />

      <Space style={{ marginBottom: 24 }}>
        <Input
          placeholder="Search users..."
          prefix={<SearchOutlined />}
          onChange={(e) => handleSearch(e.target.value)}
          style={{ width: 300 }}
        />

        <Select
          placeholder="Filter by role"
          style={{ width: 200 }}
          onChange={handleRoleFilter}
          allowClear
        >
          <Option value="PLAYER">Player</Option>
          <Option value="ORGANIZER">Organizer</Option>
          <Option value="ADMIN">Admin</Option>
        </Select>
      </Space>

      {/* Users Table */}
      <UsersTable
        users={users}
        loading={isLoading}
        onEdit={handleEdit}
        onApproveOrganizer={approveOrganizer}
      />

      {/* Edit Modal */}
      <EditUserModal
        open={isEditOpen}
        user={selectedUser}
        onClose={() => setIsEditOpen(false)}
        onUpdate={updateUser}
      />
    </>
  );
};

export default UsersManagement;

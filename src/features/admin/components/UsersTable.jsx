import { Table, Tag, Button, Dropdown, Space, Popconfirm, Tooltip } from "antd";
import {
  MoreOutlined,
  EditOutlined,
  DeleteOutlined,
  StopOutlined,
  CheckCircleOutlined,
  SafetyCertificateOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";

const UsersTable = ({
  users,
  loading,
  pagination,
  onChange,
  onEdit,
  onDelete,
  onSuspend,
  onActivate,
  onApproveOrganizer,
}) => {
  const getMenuItems = (record) => {
    const items = [];

    // Approve Organizer (only for unapproved organizers)
    if (record.userType === "ORGANIZER" && !record.organizerApproved) {
      items.push({
        key: "approve",
        icon: <SafetyCertificateOutlined />,
        label: "Approve Organizer",
        onClick: () => onApproveOrganizer && onApproveOrganizer(record.userId, true),
      });
    }

    // Suspend (only if active)
    if (record.userStatus === "ACTIVE") {
      items.push({
        key: "suspend",
        icon: <StopOutlined />,
        label: "Suspend User",
        onClick: () => onSuspend(record),
        danger: true,
      });
    }

    // Activate (only if suspended/inactive)
    if (record.userStatus !== "ACTIVE") {
      items.push({
        key: "activate",
        icon: <CheckCircleOutlined />,
        label: "Activate User",
        onClick: () => onActivate(record),
      });
    }

    return items;
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "fullName",
      key: "fullName",
      render: (text, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{text}</div>
          <div style={{ fontSize: 12, color: "#888" }}>{record.email}</div>
        </div>
      ),
    },
    {
      title: "Role",
      dataIndex: "userType",
      key: "userType",
      render: (type) => {
        const colors = {
          PLAYER: "blue",
          ORGANIZER: "purple",
          ADMIN: "red",
        };
        return <Tag color={colors[type]}>{type}</Tag>;
      },
    },
    {
      title: "Status",
      dataIndex: "userStatus",
      key: "userStatus",
      render: (status) => {
        const colors = {
          ACTIVE: "success",
          INACTIVE: "default",
          SUSPENDED: "error",
        };
        return <Tag color={colors[status]}>{status}</Tag>;
      },
    },
    {
      title: "Email Verified",
      dataIndex: "emailVerified",
      key: "emailVerified",
      render: (verified) =>
        verified ? (
          <Tag icon={<CheckCircleOutlined />} color="success">
            Verified
          </Tag>
        ) : (
          <Tag color="warning">Pending</Tag>
        ),
    },
    {
      title: "Organizer Status",
      key: "organizerApproved",
      render: (_, record) => {
        if (record.userType !== "ORGANIZER") {
          return <Tag color="default">N/A</Tag>;
        }
        return record.organizerApproved ? (
          <Tag icon={<SafetyCertificateOutlined />} color="success">
            Approved
          </Tag>
        ) : (
          <Tag color="warning">Pending Approval</Tag>
        );
      },
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Joined",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Last Login",
      dataIndex: "lastLogin",
      key: "lastLogin",
      render: (date) => (date ? dayjs(date).format("MMM DD, YYYY") : "-"),
    },
    {
      title: "Actions",
      key: "actions",
      fixed: "right",
      width: 280,
      render: (_, record) => {
        // Admin users are protected
        if (record.userType === "ADMIN") {
          return <Tag color="red">Protected</Tag>;
        }

        const menuItems = getMenuItems(record);
        const showApproveButton = record.userType === "ORGANIZER" && !record.organizerApproved;

        return (
          <Space size="small">
            {showApproveButton && (
              <Popconfirm
                title="Approve Organizer"
                description="Approve this organizer to create and manage events?"
                onConfirm={() => onApproveOrganizer && onApproveOrganizer(record.userId, true)}
                okText="Yes, Approve"
                cancelText="Cancel"
              >
                <Tooltip title="Approve Organizer">
                  <Button
                    type="primary"
                    icon={<SafetyCertificateOutlined />}
                    size="small"
                    style={{ backgroundColor: "#52c41a", borderColor: "#52c41a" }}
                  >
                    Approve
                  </Button>
                </Tooltip>
              </Popconfirm>
            )}

            <Tooltip title="Edit User">
              <Button
                type="primary"
                icon={<EditOutlined />}
                size="small"
                onClick={() => onEdit(record)}
              >
                Edit
              </Button>
            </Tooltip>

            <Popconfirm
              title="Delete User"
              description="Are you sure you want to delete this user? This action cannot be undone."
              onConfirm={() => onDelete(record.userId)}
              okText="Yes, Delete"
              cancelText="Cancel"
              okButtonProps={{ danger: true }}
            >
              <Tooltip title="Delete User">
                <Button danger icon={<DeleteOutlined />} size="small">
                  Delete
                </Button>
              </Tooltip>
            </Popconfirm>

            {menuItems.length > 0 && (
              <Dropdown menu={{ items: menuItems }} placement="bottomRight">
                <Button icon={<MoreOutlined />} size="small" />
              </Dropdown>
            )}
          </Space>
        );
      },
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={users}
      loading={loading}
      rowKey="userId"
      pagination={pagination}
      onChange={onChange}
      scroll={{ x: 1200 }}
    />
  );
};

export default UsersTable;

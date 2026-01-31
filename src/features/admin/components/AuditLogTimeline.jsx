// src/features/admin/components/AuditLogTimeline.jsx
import {
  Typography,
  Tag,
  Spin,
  Empty,
  Pagination,
  Card,
  Avatar,
  Tooltip,
} from "antd";
import {
  UserOutlined,
  CalendarOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  SettingOutlined,
  PlusCircleOutlined,
  EditOutlined,
  DeleteOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  EyeOutlined,
  LoginOutlined,
  LogoutOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

const { Text, Title } = Typography;

// Action type configurations
const ACTION_CONFIG = {
  CREATE: {
    color: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.1)",
    icon: <PlusCircleOutlined />,
    label: "Created",
  },
  UPDATE: {
    color: "#6366f1",
    bgColor: "rgba(99, 102, 241, 0.1)",
    icon: <EditOutlined />,
    label: "Updated",
  },
  DELETE: {
    color: "#ef4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    icon: <DeleteOutlined />,
    label: "Deleted",
  },
  APPROVE: {
    color: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.1)",
    icon: <CheckCircleOutlined />,
    label: "Approved",
  },
  REJECT: {
    color: "#ef4444",
    bgColor: "rgba(239, 68, 68, 0.1)",
    icon: <CloseCircleOutlined />,
    label: "Rejected",
  },
  VIEW: {
    color: "#64748b",
    bgColor: "rgba(100, 116, 139, 0.1)",
    icon: <EyeOutlined />,
    label: "Viewed",
  },
  LOGIN: {
    color: "#6366f1",
    bgColor: "rgba(99, 102, 241, 0.1)",
    icon: <LoginOutlined />,
    label: "Logged In",
  },
  LOGOUT: {
    color: "#64748b",
    bgColor: "rgba(100, 116, 139, 0.1)",
    icon: <LogoutOutlined />,
    label: "Logged Out",
  },
  STATUS_CHANGE: {
    color: "#f59e0b",
    bgColor: "rgba(245, 158, 11, 0.1)",
    icon: <EditOutlined />,
    label: "Status Changed",
  },
};

// Entity type configurations
const ENTITY_CONFIG = {
  user: {
    color: "#6366f1",
    bgColor: "rgba(99, 102, 241, 0.1)",
    icon: <UserOutlined />,
    label: "User",
  },
  event: {
    color: "#8b5cf6",
    bgColor: "rgba(139, 92, 246, 0.1)",
    icon: <CalendarOutlined />,
    label: "Event",
  },
  booking: {
    color: "#ec4899",
    bgColor: "rgba(236, 72, 153, 0.1)",
    icon: <ShoppingCartOutlined />,
    label: "Booking",
  },
  payment: {
    color: "#10b981",
    bgColor: "rgba(16, 185, 129, 0.1)",
    icon: <DollarOutlined />,
    label: "Payment",
  },
  settings: {
    color: "#64748b",
    bgColor: "rgba(100, 116, 139, 0.1)",
    icon: <SettingOutlined />,
    label: "Settings",
  },
};

const getActionConfig = (action) => {
  return ACTION_CONFIG[action?.toUpperCase()] || ACTION_CONFIG.UPDATE;
};

const getEntityConfig = (entityType) => {
  return ENTITY_CONFIG[entityType?.toLowerCase()] || ENTITY_CONFIG.user;
};

// Parse changes from oldValues and newValues JSON strings
const parseChanges = (oldValues, newValues) => {
  try {
    const oldObj = oldValues ? JSON.parse(oldValues) : {};
    const newObj = newValues ? JSON.parse(newValues) : {};
    const changes = {};

    // Get all keys from both objects
    const allKeys = new Set([...Object.keys(oldObj), ...Object.keys(newObj)]);

    allKeys.forEach((key) => {
      if (oldObj[key] !== newObj[key]) {
        changes[key] = {
          from: oldObj[key],
          to: newObj[key],
        };
      }
    });

    return changes;
  } catch {
    return {};
  }
};

// Map backend action to frontend action format
const mapAction = (action) => {
  if (!action) return "UPDATE";
  // Handle actions like "UPDATE_USER_STATUS" -> "UPDATE"
  const actionMap = {
    CREATE_USER: "CREATE",
    UPDATE_USER: "UPDATE",
    UPDATE_USER_STATUS: "STATUS_CHANGE",
    DELETE_USER: "DELETE",
    APPROVE_ORGANIZER: "APPROVE",
    REJECT_ORGANIZER: "REJECT",
    ADMIN_UPDATE_EVENT: "UPDATE",
    UPDATE_FEATURED_STATUS: "UPDATE",
    DELETE_EVENT: "DELETE",
    APPROVE_EDIT_REQUEST: "APPROVE",
    REJECT_EDIT_REQUEST: "REJECT",
    UPDATE_BOOKING_STATUS: "STATUS_CHANGE",
  };
  return actionMap[action] || action.split("_")[0] || "UPDATE";
};

const AuditLogItem = ({ log }) => {
  const mappedAction = mapAction(log.action);
  const actionConfig = getActionConfig(mappedAction);
  const entityConfig = getEntityConfig(log.entityType);
  const timestamp = dayjs(log.createdAt);
  const changes = parseChanges(log.oldValues, log.newValues);
  // Use admin field from backend (not user)
  const admin = log.admin;

  return (
    <Card
      size="small"
      style={{
        marginBottom: 12,
        borderRadius: 12,
        border: "1px solid #e2e8f0",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
      }}
      styles={{
        body: {
          padding: "16px 20px",
        },
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
        {/* Action Icon */}
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: actionConfig.bgColor,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
            color: actionConfig.color,
            flexShrink: 0,
          }}
        >
          {actionConfig.icon}
        </div>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 8,
              marginBottom: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Tag
                style={{
                  margin: 0,
                  borderRadius: 6,
                  background: actionConfig.bgColor,
                  color: actionConfig.color,
                  border: "none",
                  fontWeight: 600,
                  fontSize: 12,
                }}
              >
                {actionConfig.label}
              </Tag>
              <Tag
                icon={entityConfig.icon}
                style={{
                  margin: 0,
                  borderRadius: 6,
                  background: entityConfig.bgColor,
                  color: entityConfig.color,
                  border: "none",
                  fontSize: 12,
                }}
              >
                {entityConfig.label}
              </Tag>
            </div>
            <Tooltip title={timestamp.format("MMMM D, YYYY h:mm:ss A")}>
              <Text
                type="secondary"
                style={{
                  fontSize: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <ClockCircleOutlined />
                {timestamp.fromNow()}
              </Text>
            </Tooltip>
          </div>

          {/* Description */}
          <Text style={{ color: "#334155", fontSize: 14 }}>
            {formatActionDescription(log.action, log.entityType, log.entityId)}
          </Text>

          {/* Admin Info */}
          {admin && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginTop: 10,
                padding: "8px 12px",
                background: "#f8fafc",
                borderRadius: 8,
              }}
            >
              <Avatar
                size={24}
                icon={<UserOutlined />}
                style={{ background: "#6366f1" }}
              />
              <Text style={{ fontSize: 13, color: "#64748b" }}>
                by{" "}
                <Text strong style={{ color: "#334155" }}>
                  {admin.fullName || admin.email || "System"}
                </Text>
              </Text>
              {log.ipAddress && (
                <Text
                  type="secondary"
                  style={{ fontSize: 12, marginLeft: "auto" }}
                >
                  IP: {log.ipAddress}
                </Text>
              )}
            </div>
          )}

          {/* Changes Details */}
          {Object.keys(changes).length > 0 && (
            <div
              style={{
                marginTop: 10,
                padding: "10px 12px",
                background: "#f8fafc",
                borderRadius: 8,
                fontSize: 13,
              }}
            >
              <Text
                strong
                style={{ display: "block", marginBottom: 6, color: "#64748b" }}
              >
                Changes:
              </Text>
              {Object.entries(changes).map(([field, change]) => (
                <div key={field} style={{ marginBottom: 4 }}>
                  <Text style={{ color: "#64748b" }}>{formatFieldName(field)}: </Text>
                  {change.from !== undefined && change.from !== null && (
                    <Text delete type="secondary" style={{ marginRight: 8 }}>
                      {String(change.from)}
                    </Text>
                  )}
                  <Text style={{ color: "#10b981" }}>
                    {String(change.to ?? "")}
                  </Text>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

const formatActionDescription = (action, entityType, entityId) => {
  const actionDescriptions = {
    CREATE_USER: `Created new user (ID: ${entityId})`,
    UPDATE_USER: `Updated user details (ID: ${entityId})`,
    UPDATE_USER_STATUS: `Changed user status (ID: ${entityId})`,
    DELETE_USER: `Deleted user (ID: ${entityId})`,
    APPROVE_ORGANIZER: `Approved organizer account (ID: ${entityId})`,
    REJECT_ORGANIZER: `Rejected organizer account (ID: ${entityId})`,
    ADMIN_UPDATE_EVENT: `Updated event details (ID: ${entityId})`,
    UPDATE_FEATURED_STATUS: `Changed event featured status (ID: ${entityId})`,
    DELETE_EVENT: `Deleted event (ID: ${entityId})`,
    APPROVE_EDIT_REQUEST: `Approved edit request for event (ID: ${entityId})`,
    REJECT_EDIT_REQUEST: `Rejected edit request for event (ID: ${entityId})`,
    UPDATE_BOOKING_STATUS: `Changed booking status (ID: ${entityId})`,
  };

  if (actionDescriptions[action]) {
    return actionDescriptions[action];
  }

  // Fallback: format action string
  const formattedAction = action
    ?.replace(/_/g, " ")
    .toLowerCase()
    .replace(/^./, (s) => s.toUpperCase());

  return `${formattedAction || "Action"} on ${entityType?.toLowerCase() || "record"} (ID: ${entityId || "N/A"})`;
};

const formatFieldName = (field) => {
  return field
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str.toUpperCase())
    .trim();
};

export const AuditLogTimeline = ({ logs = [], loading, pagination }) => {
  if (loading) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "60px 0",
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  if (!logs || logs.length === 0) {
    return (
      <Empty
        description="No audit logs found"
        style={{ padding: "60px 0" }}
        image={Empty.PRESENTED_IMAGE_SIMPLE}
      />
    );
  }

  return (
    <div>
      {/* Stats Summary */}
      <div
        style={{
          display: "flex",
          gap: 16,
          marginBottom: 24,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            padding: "12px 20px",
            background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
            borderRadius: 12,
            color: "#fff",
          }}
        >
          <Text style={{ color: "rgba(255,255,255,0.8)", fontSize: 12 }}>
            Total Logs
          </Text>
          <Title level={4} style={{ margin: 0, color: "#fff" }}>
            {pagination?.total || logs.length}
          </Title>
        </div>
      </div>

      {/* Logs List */}
      <div>
        {logs.map((log, index) => (
          <AuditLogItem key={log.logId || index} log={log} />
        ))}
      </div>

      {/* Pagination */}
      {pagination && pagination.total > pagination.pageSize && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 24,
            paddingTop: 24,
            borderTop: "1px solid #e2e8f0",
          }}
        >
          <Pagination
            current={pagination.current}
            pageSize={pagination.pageSize}
            total={pagination.total}
            onChange={pagination.onChange}
            showSizeChanger={false}
            showTotal={(total, range) =>
              `${range[0]}-${range[1]} of ${total} logs`
            }
          />
        </div>
      )}
    </div>
  );
};

export default AuditLogTimeline;

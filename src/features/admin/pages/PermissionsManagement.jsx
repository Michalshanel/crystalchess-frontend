// src/features/admin/pages/PermissionsManagement.jsx
import { useEffect, useState } from "react";
import {
  Card,
  Row,
  Col,
  message,
  Spin,
  Alert,
  Button,
  Space,
  Modal,
  Tooltip,
  Badge,
} from "antd";
import {
  ReloadOutlined,
  UndoOutlined,
  SaveOutlined,
  CheckCircleOutlined,
  CloudSyncOutlined,
} from "@ant-design/icons";
import PageHeader from "../../../components/shared/PageHeader";
import { PermissionToggles } from "../components/PermissionToggles";
import usePermissionStore from "../../../store/permissionStore";

const PermissionsManagement = () => {
  const {
    permissions,
    loading,
    error,
    lastFetched,
    fetchSettings,
    updatePermission,
    togglePermission,
    resetPermissions,
    clearError,
  } = usePermissionStore();

  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  // Fetch settings on mount
  useEffect(() => {
    fetchSettings().catch(() => {
      message.error("Failed to load settings");
    });
  }, [fetchSettings]);

  // Handle toggle with optimistic update
  const handleToggle = async (key) => {
    setSaving(true);
    try {
      await togglePermission(key);
      setLastSaved(Date.now());
      message.success("Setting updated");
    } catch {
      message.error("Failed to update setting");
    } finally {
      setSaving(false);
    }
  };

  // Handle value update (for inputs like platform fee)
  const handleUpdate = async (key, value) => {
    setSaving(true);
    try {
      await updatePermission(key, value);
      setLastSaved(Date.now());
      message.success("Setting updated");
    } catch {
      message.error("Failed to update setting");
    } finally {
      setSaving(false);
    }
  };

  // Handle reset to defaults
  const handleReset = () => {
    Modal.confirm({
      title: "Reset All Settings?",
      content:
        "This will reset all settings to their default values. This action cannot be undone.",
      okText: "Reset",
      okType: "danger",
      cancelText: "Cancel",
      onOk: async () => {
        try {
          await resetPermissions();
          setLastSaved(Date.now());
          message.success("Settings reset to defaults");
        } catch {
          message.error("Failed to reset settings");
        }
      },
    });
  };

  // Handle refresh
  const handleRefresh = async () => {
    try {
      await fetchSettings();
      message.success("Settings refreshed");
    } catch {
      message.error("Failed to refresh settings");
    }
  };

  const permissionGroups = [
    {
      title: "User Management",
      description: "Control user registration and account settings",
      permissions: [
        {
          key: "allowOrganizerSelfRegistration",
          label: "Allow Organizer Self Registration",
          description:
            "Users can register as organizers (requires admin approval)",
        },
        {
          key: "autoApproveOrganizers",
          label: "Auto-Approve Organizers",
          description: "Automatically approve new organizer registrations",
        },
        {
          key: "allowUserSelfDelete",
          label: "Allow User Self Delete",
          description: "Users can delete their own accounts",
        },
      ],
    },
    {
      title: "Event Management",
      description: "Control event creation and editing permissions",
      permissions: [
        {
          key: "allowOrganizerEventEdit",
          label: "Allow Organizer Event Edit",
          description: "Organizers can edit their own events directly",
        },
        {
          key: "allowOrganizerEventDelete",
          label: "Allow Organizer Event Delete",
          description: "Organizers can delete their own events",
        },
        {
          key: "autoApproveEvents",
          label: "Auto-Approve Events",
          description: "New events are automatically approved and visible",
        },
      ],
    },
    {
      title: "Booking Management",
      description: "Control booking and cancellation policies",
      permissions: [
        {
          key: "allowBookingCancellation",
          label: "Allow Booking Cancellation",
          description: "Users can cancel their bookings",
        },
        {
          key: "allowRefunds",
          label: "Allow Refunds",
          description: "Process refunds for cancelled bookings",
        },
        {
          key: "autoConfirmBookings",
          label: "Auto-Confirm Bookings",
          description: "Bookings are automatically confirmed after payment",
        },
        {
          key: "requirePaymentForBooking",
          label: "Require Payment for Booking",
          description: "Payment must be completed to confirm booking",
        },
      ],
    },
    {
      title: "Payment Settings",
      description: "Configure payment methods and fees",
      permissions: [
        {
          key: "enableOnlinePayment",
          label: "Enable Online Payment",
          description: "Allow Razorpay online payments",
        },
        {
          key: "enableOfflinePayment",
          label: "Enable Offline Payment",
          description: "Allow cash/bank transfer payments",
        },
        {
          key: "platformFeeEnabled",
          label: "Platform Fee Enabled",
          description: "Charge platform fee on bookings",
          hasInput: true,
          inputKey: "platformFeeAmount",
          inputLabel: "Platform Fee (₹)",
          inputType: "number",
        },
      ],
    },
    {
      title: "Notifications",
      description: "Control notification channels",
      permissions: [
        {
          key: "enableEmailNotifications",
          label: "Enable Email Notifications",
          description: "Send email notifications to users",
        },
        {
          key: "enableSMSNotifications",
          label: "Enable SMS Notifications",
          description: "Send SMS notifications to users",
        },
        {
          key: "enablePushNotifications",
          label: "Enable Push Notifications",
          description: "Send browser push notifications",
        },
      ],
    },
    {
      title: "System Settings",
      description: "Critical system controls",
      permissions: [
        {
          key: "maintenanceMode",
          label: "Maintenance Mode",
          description: "Put system in maintenance mode (users cannot access)",
          danger: true,
        },
        {
          key: "allowNewRegistrations",
          label: "Allow New Registrations",
          description: "Allow new user registrations",
        },
        {
          key: "allowNewEventCreation",
          label: "Allow New Event Creation",
          description: "Organizers can create new events",
        },
        {
          key: "allowNewBookings",
          label: "Allow New Bookings",
          description: "Users can make new bookings",
        },
      ],
    },
    {
      title: "Features",
      description: "Toggle platform features",
      permissions: [
        {
          key: "enableFlashNews",
          label: "Enable Flash News",
          description: "Show flash news on homepage",
        },
        {
          key: "enableFeaturedEvents",
          label: "Enable Featured Events",
          description: "Show featured events section",
        },
        {
          key: "enableGoogleLogin",
          label: "Enable Google Login",
          description: "Allow Google OAuth authentication",
        },
      ],
    },
  ];

  // Loading state
  if (loading && Object.keys(permissions).length === 0) {
    return (
      <>
        <PageHeader
          title="Permissions Management"
          subtitle="Configure system permissions and feature toggles"
        />
        <div style={{ textAlign: "center", padding: 100 }}>
          <Spin size="large" />
          <div style={{ marginTop: 16, color: "#666" }}>Loading settings...</div>
        </div>
      </>
    );
  }

  // Error state
  if (error && Object.keys(permissions).length === 0) {
    return (
      <>
        <PageHeader
          title="Permissions Management"
          subtitle="Configure system permissions and feature toggles"
        />
        <Alert
          message="Failed to Load Settings"
          description={error}
          type="error"
          showIcon
          action={
            <Button onClick={() => { clearError(); fetchSettings(); }}>
              Retry
            </Button>
          }
        />
      </>
    );
  }

  return (
    <>
      <PageHeader
        title="Permissions Management"
        subtitle="Configure system permissions and feature toggles"
        extra={
          <Space>
            {lastSaved && (
              <Tooltip title={`Last saved: ${new Date(lastSaved).toLocaleTimeString()}`}>
                <Badge status="success" text="Saved" />
              </Tooltip>
            )}
            {saving && (
              <Badge status="processing" text="Saving..." />
            )}
            <Tooltip title="Refresh settings from server">
              <Button
                icon={<ReloadOutlined spin={loading} />}
                onClick={handleRefresh}
                disabled={loading}
              >
                Refresh
              </Button>
            </Tooltip>
            <Tooltip title="Reset all settings to defaults">
              <Button
                icon={<UndoOutlined />}
                onClick={handleReset}
                danger
              >
                Reset to Defaults
              </Button>
            </Tooltip>
          </Space>
        }
      />

      {/* Sync indicator */}
      <Alert
        message={
          <Space>
            <CloudSyncOutlined />
            <span>
              Settings are synced with the server and apply to all users instantly.
            </span>
            {lastFetched && (
              <span style={{ color: "#666" }}>
                Last synced: {new Date(lastFetched).toLocaleTimeString()}
              </span>
            )}
          </Space>
        }
        type="info"
        showIcon={false}
        style={{ marginBottom: 16 }}
      />

      <Row gutter={[16, 16]}>
        {permissionGroups.map((group) => (
          <Col xs={24} lg={12} key={group.title}>
            <Card
              title={group.title}
              size="small"
              extra={
                <span style={{ fontSize: 12, color: "#999" }}>
                  {group.description}
                </span>
              }
            >
              <PermissionToggles
                permissions={group.permissions}
                values={permissions}
                onToggle={handleToggle}
                onUpdate={handleUpdate}
                disabled={saving}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default PermissionsManagement;

// src/components/notifications/NotificationBell.jsx
import { Badge, Dropdown, List, Button, Typography, Empty } from "antd";
import { BellOutlined, CheckOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import notificationService from "../../api/services/notification.service";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

const { Text } = Typography;

const NotificationBell = () => {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  // Fetch notifications
  const { data: notifications = [] } = useQuery({
    queryKey: ["notifications"],
    queryFn: () => notificationService.getNotifications({ limit: 10 }),
    select: (data) => Array.isArray(data) ? data : [],
  });

  // Fetch unread count
  const { data: unreadCount = 0 } = useQuery({
    queryKey: ["unread-count"],
    queryFn: () => notificationService.getUnreadCount(),
    select: (data) => data?.count || 0,
  });

  // Mark as read mutation
  const markAsReadMutation = useMutation({
    mutationFn: (id) => notificationService.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["unread-count"] });
    },
  });

  // Mark all as read mutation
  const markAllAsReadMutation = useMutation({
    mutationFn: () => notificationService.markAllAsRead(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      queryClient.invalidateQueries({ queryKey: ["unread-count"] });
    },
  });

  const handleMarkAsRead = (id) => {
    markAsReadMutation.mutate(id);
  };

  const handleMarkAllAsRead = () => {
    markAllAsReadMutation.mutate();
    setOpen(false);
  };

  const notificationContent = (
    <div
      style={{
        width: 360,
        maxHeight: 500,
        overflow: "auto",
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 10px 40px rgba(0, 0, 0, 0.15)",
        border: "1px solid #e2e8f0",
      }}
    >
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid #e2e8f0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text strong style={{ fontSize: 16, color: "#0f172a" }}>Notifications</Text>
        {unreadCount > 0 && (
          <Button
            type="link"
            size="small"
            onClick={handleMarkAllAsRead}
            style={{ color: "#6366f1", fontWeight: 500 }}
          >
            Mark all as read
          </Button>
        )}
      </div>
      {notifications.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No notifications"
          style={{ padding: "40px 0" }}
        />
      ) : (
        <List
          dataSource={notifications}
          renderItem={(item) => {
            const isRead = item.notificationStatus === "SENT";
            return (
              <List.Item
                style={{
                  padding: "14px 20px",
                  cursor: "pointer",
                  background: isRead ? "#fff" : "rgba(99, 102, 241, 0.05)",
                  borderBottom: "1px solid #f1f5f9",
                  transition: "all 0.2s ease",
                }}
                onClick={() => !isRead && handleMarkAsRead(item.notificationId)}
              >
                <List.Item.Meta
                  title={
                    <div
                      style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                    >
                      <Text strong={!isRead} style={{ color: "#0f172a" }}>{item.subject || "Notification"}</Text>
                      {!isRead && <Badge status="processing" color="#6366f1" />}
                    </div>
                  }
                  description={
                    <>
                      <Text style={{ color: "#64748b", fontSize: 13 }}>{item.message}</Text>
                      <br />
                      <Text style={{ color: "#94a3b8", fontSize: 12 }}>
                        {dayjs(item.createdAt).fromNow()}
                      </Text>
                    </>
                  }
                />
              </List.Item>
            );
          }}
        />
      )}
    </div>
  );

  return (
    <Dropdown
      dropdownRender={() => notificationContent}
      trigger={["click"]}
      open={open}
      onOpenChange={setOpen}
      placement="bottomRight"
    >
      <Badge count={unreadCount} offset={[-5, 5]}>
        <Button
          type="text"
          icon={<BellOutlined style={{ fontSize: 20, color: "#64748b" }} />}
          style={{
            height: 44,
            width: 44,
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        />
      </Badge>
    </Dropdown>
  );
};

export default NotificationBell;

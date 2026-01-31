// src/features/admin/components/FlashNewsTable.jsx
import { Table, Switch, Button, Popconfirm, message } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import notificationService from "../../../api/services/notification.service";
import dayjs from "dayjs";

const FlashNewsTable = ({ flashNews, loading }) => {
  const queryClient = useQueryClient();

  const toggleMutation = useMutation({
    mutationFn: notificationService.toggleFlashNewsStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-flash-news"] });
      message.success("Status updated");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: notificationService.deleteFlashNews,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-flash-news"] });
      message.success("Deleted");
    },
  });

  const columns = [
    { title: "Message", dataIndex: "message", key: "message" },
    {
      title: "Active",
      dataIndex: "isActive",
      key: "active",
      render: (active, record) => (
        <Switch
          checked={active}
          onChange={() => toggleMutation.mutate(record._id)}
        />
      ),
    },
    {
      title: "Created",
      dataIndex: "createdAt",
      key: "created",
      render: (date) => dayjs(date).format("MMM DD, YYYY"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Popconfirm
          title="Delete?"
          onConfirm={() => deleteMutation.mutate(record._id)}
        >
          <Button danger size="small" icon={<DeleteOutlined />} />
        </Popconfirm>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={flashNews}
      loading={loading}
      rowKey="_id"
    />
  );
};

export default FlashNewsTable;

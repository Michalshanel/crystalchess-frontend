// src/features/admin/pages/FlashNewsManagement.jsx
import { useState } from "react";
import { Card, Button, Form, Input, Modal, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import PageHeader from "../../../components/shared/PageHeader";
import FlashNewsTable from "../components/FlashNewsTable";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import notificationService from "../../../api/services/notification.service";

const { TextArea } = Input;

const FlashNewsManagement = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingNews, setEditingNews] = useState(null);
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  const { data: flashNews, isLoading } = useQuery({
    queryKey: ["admin-flash-news"],
    queryFn: notificationService.getAllFlashNews,
  });

  const createMutation = useMutation({
    mutationFn: notificationService.createFlashNews,
    onSuccess: () => {
      message.success("Flash news created successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-flash-news"] });
      handleModalClose();
    },
    onError: (error) => {
      message.error(error.message || "Failed to create flash news");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => notificationService.updateFlashNews(id, data),
    onSuccess: () => {
      message.success("Flash news updated successfully");
      queryClient.invalidateQueries({ queryKey: ["admin-flash-news"] });
      handleModalClose();
    },
    onError: (error) => {
      message.error(error.message || "Failed to update flash news");
    },
  });

  const handleModalClose = () => {
    setIsModalVisible(false);
    setEditingNews(null);
    form.resetFields();
  };

  const handleEdit = (news) => {
    setEditingNews(news);
    form.setFieldsValue({ message: news.message });
    setIsModalVisible(true);
  };

  const handleSubmit = (values) => {
    if (editingNews) {
      updateMutation.mutate({ id: editingNews.id, data: values });
    } else {
      createMutation.mutate(values);
    }
  };

  return (
    <>
      <PageHeader
        title="Flash News Management"
        subtitle="Manage homepage flash news announcements"
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsModalVisible(true)}
          >
            Create Flash News
          </Button>
        }
      />

      <Card>
        <FlashNewsTable
          flashNews={flashNews || []}
          loading={isLoading}
          onEdit={handleEdit}
        />
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        title={editingNews ? "Edit Flash News" : "Create Flash News"}
        open={isModalVisible}
        onCancel={handleModalClose}
        onOk={() => form.submit()}
        confirmLoading={createMutation.isPending || updateMutation.isPending}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="message"
            label="Message"
            rules={[
              { required: true, message: "Please enter message" },
              { min: 10, message: "Message must be at least 10 characters" },
            ]}
          >
            <TextArea
              rows={4}
              placeholder="Enter flash news message..."
              maxLength={200}
              showCount
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default FlashNewsManagement;

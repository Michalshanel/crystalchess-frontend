// src/features/admin/pages/EmailTemplatesManagement.jsx
import { useState } from "react";
import { Card, Button, Form, Input, Modal, message, Tag, Space } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import PageHeader from "../../../components/shared/PageHeader";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import notificationService from "../../../api/services/notification.service";
import { Table } from "antd";
import { formatDate } from "../../../lib/formatters";

const { TextArea } = Input;

const EmailTemplatesManagement = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [form] = Form.useForm();
  const queryClient = useQueryClient();

  const { data: templates, isLoading } = useQuery({
    queryKey: ["email-templates"],
    queryFn: notificationService.getEmailTemplates,
  });

  const createMutation = useMutation({
    mutationFn: notificationService.createEmailTemplate,
    onSuccess: () => {
      message.success("Email template created successfully");
      queryClient.invalidateQueries({ queryKey: ["email-templates"] });
      handleModalClose();
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) =>
      notificationService.updateEmailTemplate(id, data),
    onSuccess: () => {
      message.success("Email template updated successfully");
      queryClient.invalidateQueries({ queryKey: ["email-templates"] });
      handleModalClose();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: notificationService.deleteEmailTemplate,
    onSuccess: () => {
      message.success("Email template deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["email-templates"] });
    },
  });

  const handleModalClose = () => {
    setIsModalVisible(false);
    setEditingTemplate(null);
    form.resetFields();
  };

  const handleEdit = (template) => {
    setEditingTemplate(template);
    form.setFieldsValue({
      templateName: template.templateName,
      subject: template.subject,
      body: template.body,
      variables: template.variables,
    });
    setIsModalVisible(true);
  };

  const handleSubmit = (values) => {
    if (editingTemplate) {
      updateMutation.mutate({ id: editingTemplate.templateId, data: values });
    } else {
      createMutation.mutate(values);
    }
  };

  const columns = [
    {
      title: "Template Name",
      dataIndex: "templateName",
      key: "templateName",
    },
    {
      title: "Subject",
      dataIndex: "subject",
      key: "subject",
    },
    {
      title: "Variables",
      dataIndex: "variables",
      key: "variables",
      render: (variables) => {
        try {
          const vars = JSON.parse(variables);
          return (
            <Space size={[0, 4]} wrap>
              {vars.map((v) => (
                <Tag key={v}>{v}</Tag>
              ))}
            </Space>
          );
        } catch {
          return "-";
        }
      },
    },
    {
      title: "Updated",
      dataIndex: "updatedAt",
      key: "updatedAt",
      render: (date) => formatDate(date),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button type="link" size="small" onClick={() => handleEdit(record)}>
            Edit
          </Button>
          <Button
            type="link"
            danger
            size="small"
            onClick={() => deleteMutation.mutate(record.templateId)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Email Templates Management"
        subtitle="Manage email notification templates"
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setIsModalVisible(true)}
          >
            Create Template
          </Button>
        }
      />

      <Card>
        <Table
          dataSource={templates || []}
          columns={columns}
          rowKey="templateId"
          loading={isLoading}
        />
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        title={
          editingTemplate ? "Edit Email Template" : "Create Email Template"
        }
        open={isModalVisible}
        onCancel={handleModalClose}
        onOk={() => form.submit()}
        width={700}
        confirmLoading={createMutation.isPending || updateMutation.isPending}
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Form.Item
            name="templateName"
            label="Template Name"
            rules={[{ required: true, message: "Please enter template name" }]}
          >
            <Input placeholder="BOOKING_CONFIRMATION" />
          </Form.Item>

          <Form.Item
            name="subject"
            label="Email Subject"
            rules={[{ required: true, message: "Please enter email subject" }]}
          >
            <Input placeholder="Booking Confirmation - {{eventName}}" />
          </Form.Item>

          <Form.Item
            name="body"
            label="Email Body (HTML)"
            rules={[{ required: true, message: "Please enter email body" }]}
          >
            <TextArea rows={8} placeholder="<h1>Hello {{userName}}</h1>..." />
          </Form.Item>

          <Form.Item
            name="variables"
            label="Variables (JSON array)"
            rules={[{ required: true, message: "Please enter variables" }]}
          >
            <Input placeholder='["userName", "eventName", "bookingRef"]' />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default EmailTemplatesManagement;

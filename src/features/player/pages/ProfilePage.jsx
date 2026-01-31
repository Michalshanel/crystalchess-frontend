// src/features/player/pages/ProfilePage.jsx
import { Card, Form, Input, Button, Avatar, Upload, message, Tabs } from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  UploadOutlined,
  LockOutlined,
} from "@ant-design/icons";
import { useState } from "react";
import PageHeader from "../../../components/shared/PageHeader";
import useProfile from "../hooks/useProfile";
import authService from "../../../api/services/auth.service";
import { useMutation } from "@tanstack/react-query";

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const { profile, updateProfile, uploadProfilePicture, isLoading } =
    useProfile();
  const [form] = Form.useForm();
  const [passwordForm] = Form.useForm();

  const changePasswordMutation = useMutation({
    mutationFn: ({ currentPassword, newPassword, confirmPassword }) =>
      authService.changePassword(currentPassword, newPassword, confirmPassword),
    onSuccess: () => {
      message.success("Password changed successfully!");
      passwordForm.resetFields();
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to change password",
      );
    },
  });

  const handleProfileUpdate = (values) => {
    updateProfile.mutate(values);
  };

  const handlePasswordChange = (values) => {
    changePasswordMutation.mutate({
      currentPassword: values.currentPassword,
      newPassword: values.newPassword,
      confirmPassword: values.confirmPassword,
    });
  };

  const handleAvatarUpload = ({ file }) => {
    if (file.status === "done" || !file.status) {
      uploadProfilePicture.mutate(file.originFileObj || file);
    }
  };

  const uploadProps = {
    beforeUpload: (file) => {
      const isImage = file.type.startsWith("image/");
      if (!isImage) {
        message.error("You can only upload image files!");
        return false;
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        message.error("Image must be smaller than 2MB!");
        return false;
      }
      return false; // Prevent auto upload
    },
    onChange: handleAvatarUpload,
    showUploadList: false,
  };

  const profileTab = (
    <Card>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <Avatar
          size={120}
          src={profile?.profilePicture}
          icon={<UserOutlined />}
          style={{ backgroundColor: "#1890ff", marginBottom: 16 }}
        />
        <div>
          <Upload {...uploadProps}>
            <Button
              icon={<UploadOutlined />}
              loading={uploadProfilePicture.isPending}
            >
              Change Photo
            </Button>
          </Upload>
        </div>
      </div>

      <Form
        form={form}
        layout="vertical"
        initialValues={profile}
        onFinish={handleProfileUpdate}
        size="large"
      >
        <Form.Item
          name="fullName"
          label="Full Name"
          rules={[{ required: true, message: "Please enter your name" }]}
        >
          <Input prefix={<UserOutlined />} placeholder="Full Name" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email Address"
          rules={[
            { required: true, message: "Please enter your email" },
            { type: "email", message: "Please enter a valid email" },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="Email" disabled />
        </Form.Item>

        <Form.Item
          name="phone"
          label="Phone Number"
          rules={[
            { required: true, message: "Please enter your phone number" },
          ]}
        >
          <Input prefix={<PhoneOutlined />} placeholder="Phone Number" />
        </Form.Item>

        {profile?.userType?.toLowerCase() === "organizer" && (
          <Form.Item name="organizationName" label="Organization Name">
            <Input placeholder="Organization Name" />
          </Form.Item>
        )}

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={updateProfile.isPending}
            block
          >
            Update Profile
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );

  const securityTab = (
    <Card>
      <Form
        form={passwordForm}
        layout="vertical"
        onFinish={handlePasswordChange}
        size="large"
      >
        <Form.Item
          name="currentPassword"
          label="Current Password"
          rules={[{ required: true, message: "Please enter current password" }]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="Current Password"
          />
        </Form.Item>

        <Form.Item
          name="newPassword"
          label="New Password"
          rules={[
            { required: true, message: "Please enter new password" },
            { min: 6, message: "Password must be at least 6 characters" },
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="New Password"
          />
        </Form.Item>

        <Form.Item
          name="confirmPassword"
          label="Confirm New Password"
          dependencies={["newPassword"]}
          rules={[
            { required: true, message: "Please confirm your password" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("newPassword") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(new Error("Passwords do not match!"));
              },
            }),
          ]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            placeholder="Confirm New Password"
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            loading={changePasswordMutation.isPending}
            block
          >
            Change Password
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );

  const tabItems = [
    {
      key: "profile",
      label: "Profile Information",
      children: profileTab,
    },
    {
      key: "security",
      label: "Security",
      children: securityTab,
    },
  ];

  return (
    <>
      <PageHeader
        title="My Profile"
        subtitle="Manage your account information and settings"
      />

      <Tabs activeKey={activeTab} onChange={setActiveTab} items={tabItems} />
    </>
  );
};

export default ProfilePage;

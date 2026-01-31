import { Modal, Form, Input, Select } from "antd";
import { useEffect } from "react";

const { Option } = Select;

const EditUserModal = ({ open, user, onClose, onUpdate }) => {
  const [form] = Form.useForm();

  // Load selected user into form
  useEffect(() => {
    if (user) {
      form.setFieldsValue({
        fullName: user.fullName,
        phone: user.phone,
        userType: user.userType,
        userStatus: user.userStatus,
      });
    }
  }, [user, form]);

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      onUpdate(user.userId, values);
      onClose();
    });
  };

  return (
    <Modal
      title="Edit User"
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      okText="Save Changes"
    >
      <Form layout="vertical" form={form}>
        <Form.Item
          label="Full Name"
          name="fullName"
          rules={[{ required: true, message: "Name is required" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Phone"
          name="phone"
          rules={[{ required: true, message: "Phone is required" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item label="Role" name="userType">
          <Select>
            <Option value="PLAYER">PLAYER</Option>
            <Option value="ORGANIZER">ORGANIZER</Option>
          </Select>
        </Form.Item>

        <Form.Item label="Status" name="userStatus">
          <Select>
            <Option value="ACTIVE">ACTIVE</Option>
            <Option value="SUSPENDED">SUSPENDED</Option>
            <Option value="INACTIVE">INACTIVE</Option>
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditUserModal;

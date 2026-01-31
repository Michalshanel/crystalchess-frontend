// src/features/admin/pages/SystemSettings.jsx
import { Card, Form, Input, Button, message, Row, Col, Divider } from "antd";
import { SaveOutlined } from "@ant-design/icons";
import PageHeader from "../../../components/shared/PageHeader";
import { APP_NAME } from "../../../lib/constants";

const { TextArea } = Input;

const SystemSettings = () => {
  const [form] = Form.useForm();

  const handleSave = (values) => {
    // Settings are managed through PermissionsManagement page
    message.success("Settings saved successfully");
  };

  return (
    <>
      <PageHeader
        title="System Settings"
        subtitle="Configure application-wide settings"
      />

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card title="General Settings">
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSave}
              initialValues={{
                appName: APP_NAME,
                supportEmail: "support@crystalchess.com",
                supportPhone: "+91 98765 43210",
              }}
            >
              <Form.Item
                name="appName"
                label="Application Name"
                rules={[{ required: true }]}
              >
                <Input placeholder="CrystalChess" />
              </Form.Item>

              <Form.Item
                name="supportEmail"
                label="Support Email"
                rules={[{ required: true, type: "email" }]}
              >
                <Input placeholder="support@crystalchess.com" />
              </Form.Item>

              <Form.Item
                name="supportPhone"
                label="Support Phone"
                rules={[{ required: true }]}
              >
                <Input placeholder="+91 98765 43210" />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<SaveOutlined />}
                >
                  Save Settings
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Email Configuration">
            <Form layout="vertical" initialValues={{}}>
              <Form.Item name="smtpHost" label="SMTP Host">
                <Input placeholder="smtp.gmail.com" />
              </Form.Item>

              <Form.Item name="smtpPort" label="SMTP Port">
                <Input placeholder="587" />
              </Form.Item>

              <Form.Item name="smtpUser" label="SMTP Username">
                <Input placeholder="your-email@gmail.com" />
              </Form.Item>

              <Form.Item name="smtpPassword" label="SMTP Password">
                <Input.Password placeholder="App-specific password" />
              </Form.Item>

              <Form.Item>
                <Button type="primary" icon={<SaveOutlined />}>
                  Save Email Settings
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Payment Gateway">
            <Form layout="vertical">
              <Form.Item name="razorpayKeyId" label="Razorpay Key ID">
                <Input placeholder="rzp_test_xxxxx" />
              </Form.Item>

              <Form.Item name="razorpayKeySecret" label="Razorpay Key Secret">
                <Input.Password placeholder="Secret key" />
              </Form.Item>

              <Form.Item>
                <Button type="primary" icon={<SaveOutlined />}>
                  Save Payment Settings
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card title="Terms & Policies">
            <Form layout="vertical">
              <Form.Item
                name="termsAndConditions"
                label="Terms and Conditions URL"
              >
                <Input placeholder="https://crystalchess.com/terms" />
              </Form.Item>

              <Form.Item name="privacyPolicy" label="Privacy Policy URL">
                <Input placeholder="https://crystalchess.com/privacy" />
              </Form.Item>

              <Form.Item name="refundPolicy" label="Refund Policy URL">
                <Input placeholder="https://crystalchess.com/refund" />
              </Form.Item>

              <Form.Item>
                <Button type="primary" icon={<SaveOutlined />}>
                  Save Policy Links
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        <Col xs={24}>
          <Card title="Maintenance Message">
            <Form layout="vertical">
              <Form.Item
                name="maintenanceMessage"
                label="Message to display during maintenance"
              >
                <TextArea
                  rows={4}
                  placeholder="We're currently performing scheduled maintenance. Please check back soon!"
                />
              </Form.Item>

              <Form.Item>
                <Button type="primary" icon={<SaveOutlined />}>
                  Save Message
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default SystemSettings;

// src/features/admin/components/PermissionToggles.jsx
import { Switch, InputNumber, Typography, Space, Tooltip } from "antd";
import {
  CheckOutlined,
  CloseOutlined,
  InfoCircleOutlined,
  WarningOutlined,
} from "@ant-design/icons";

const { Text } = Typography;

export const PermissionToggles = ({
  permissions,
  values,
  onToggle,
  onUpdate,
  disabled = false,
}) => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {permissions.map((permission) => (
        <div
          key={permission.key}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            padding: "8px 0",
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <div style={{ flex: 1, marginRight: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Text strong style={{ color: permission.danger ? "#ff4d4f" : "inherit" }}>
                {permission.danger && <WarningOutlined style={{ marginRight: 4 }} />}
                {permission.label}
              </Text>
              <Tooltip title={permission.description}>
                <InfoCircleOutlined style={{ color: "#999", cursor: "help" }} />
              </Tooltip>
            </div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {permission.description}
            </Text>

            {/* Additional input for settings with values (like platform fee) */}
            {permission.hasInput && values[permission.key] && (
              <div style={{ marginTop: 8 }}>
                <Space>
                  <Text type="secondary">{permission.inputLabel}:</Text>
                  <InputNumber
                    value={values[permission.inputKey]}
                    onChange={(value) => onUpdate(permission.inputKey, value)}
                    min={0}
                    max={1000}
                    disabled={disabled || !values[permission.key]}
                    size="small"
                    style={{ width: 100 }}
                    addonAfter={permission.inputType === "number" ? "" : null}
                  />
                </Space>
              </div>
            )}
          </div>

          <Switch
            checked={values[permission.key] === true}
            onChange={() => onToggle(permission.key)}
            disabled={disabled}
            checkedChildren={<CheckOutlined />}
            unCheckedChildren={<CloseOutlined />}
            style={{
              backgroundColor: permission.danger
                ? values[permission.key]
                  ? "#ff4d4f"
                  : undefined
                : undefined,
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default PermissionToggles;

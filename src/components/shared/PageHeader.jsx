// src/components/shared/PageHeader.jsx
import { Typography, Space } from "antd";

const { Title, Text } = Typography;

const PageHeader = ({ title, subtitle, extra, icon }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 32,
        paddingBottom: 24,
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      <Space size="middle" align="center">
        {icon && (
          <div
            style={{
              width: 48,
              height: 48,
              background: "linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)",
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              color: "#6366f1",
            }}
          >
            {icon}
          </div>
        )}
        <div>
          <Title
            level={2}
            style={{
              margin: 0,
              color: "#0f172a",
              fontWeight: 700,
              fontSize: 24,
            }}
          >
            {title}
          </Title>
          {subtitle && (
            <Text style={{ color: "#64748b", fontSize: 14, marginTop: 4, display: "block" }}>
              {subtitle}
            </Text>
          )}
        </div>
      </Space>
      {extra && <Space size="middle">{extra}</Space>}
    </div>
  );
};

export default PageHeader;

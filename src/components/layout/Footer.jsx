// src/components/layout/Footer.jsx
import { Layout, Typography, Space, Divider } from "antd";
import { HeartFilled } from "@ant-design/icons";

const { Footer: AntFooter } = Layout;
const { Text, Link } = Typography;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <AntFooter
      style={{
        textAlign: "center",
        background: "#fff",
        borderTop: "1px solid #e2e8f0",
        padding: "20px 50px",
      }}
    >
      <Space split={<Divider type="vertical" style={{ borderColor: "#e2e8f0" }} />}>
        <Text style={{ color: "#64748b" }}>
          © {currentYear} CrystalChess
        </Text>
        <Text style={{ color: "#64748b" }}>
          Made with <HeartFilled style={{ color: "#ec4899", fontSize: 12 }} /> by{" "}
          <Link
            href="https://crystalchess.com"
            target="_blank"
            style={{ color: "#6366f1", fontWeight: 500 }}
          >
            CrystalChess Team
          </Link>
        </Text>
      </Space>
    </AntFooter>
  );
};

export default Footer;

// src/features/support/components/FAQAccordion.jsx
import { Collapse, Typography } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";

const { Panel } = Collapse;
const { Title, Paragraph } = Typography;

const FAQAccordion = ({ category, faqs }) => {
  return (
    <div style={{ marginBottom: 24 }}>
      <Title level={4} style={{ marginBottom: 16 }}>
        {category}
      </Title>
      <Collapse
        bordered={false}
        expandIconPosition="end"
        style={{ background: "#fafafa" }}
      >
        {faqs.map((faq, index) => (
          <Panel
            key={index}
            header={
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <QuestionCircleOutlined style={{ color: "#1890ff" }} />
                <span style={{ fontWeight: 500 }}>{faq.question}</span>
              </div>
            }
          >
            <Paragraph style={{ marginLeft: 24, marginBottom: 0 }}>
              {faq.answer}
            </Paragraph>
          </Panel>
        ))}
      </Collapse>
    </div>
  );
};

export default FAQAccordion;

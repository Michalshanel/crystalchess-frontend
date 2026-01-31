// src/components/shared/EmptyState.jsx
import { Empty, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const EmptyState = ({
  description = "No data available",
  image = Empty.PRESENTED_IMAGE_SIMPLE,
  actionText,
  onAction,
  actionIcon = <PlusOutlined />,
}) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: 400,
      }}
    >
      <Empty image={image} description={description}>
        {actionText && onAction && (
          <Button type="primary" icon={actionIcon} onClick={onAction}>
            {actionText}
          </Button>
        )}
      </Empty>
    </div>
  );
};

export default EmptyState;

// src/components/shared/LoadingOverlay.jsx
import { Spin, Typography } from "antd";
import { LoadingOutlined } from "@ant-design/icons";

const { Text } = Typography;

const LoadingOverlay = ({
  spinning = true,
  fullscreen = false,
  message = "Loading...",
  tip,
  size = "large",
  children,
}) => {
  const loadingIcon = (
    <LoadingOutlined style={{ fontSize: size === "large" ? 48 : 24 }} spin />
  );

  const overlayStyle = {
    position: fullscreen ? "fixed" : "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "rgba(255, 255, 255, 0.9)",
    zIndex: 9999,
    backdropFilter: "blur(4px)",
  };

  if (!spinning && !children) {
    return null;
  }

  if (!spinning && children) {
    return children;
  }

  return (
    <>
      {children && (
        <div style={{ filter: spinning ? "blur(2px)" : "none" }}>
          {children}
        </div>
      )}
      {spinning && (
        <div style={overlayStyle} className="loading-overlay">
          <Spin indicator={loadingIcon} size={size} tip={tip || message} />
          {message && !tip && (
            <Text style={{ marginTop: 16, fontSize: 14, color: "#666" }}>
              {message}
            </Text>
          )}
        </div>
      )}
    </>
  );
};

// Inline/Non-overlay version
export const InlineLoading = ({ message = "Loading...", size = "default" }) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 20px",
        minHeight: 200,
      }}
    >
      <Spin size={size} tip={message} />
    </div>
  );
};

// Fullscreen loading
export const FullscreenLoading = ({ message = "Loading..." }) => {
  return <LoadingOverlay spinning fullscreen message={message} />;
};

export default LoadingOverlay;

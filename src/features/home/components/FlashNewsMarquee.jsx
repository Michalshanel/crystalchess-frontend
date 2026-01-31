// src/features/home/components/FlashNewsMarquee.jsx
import { Alert } from "antd";
import { useQuery } from "@tanstack/react-query";
import notificationService from "../../../api/services/notification.service";
import { BellOutlined } from "@ant-design/icons";

const FlashNewsMarquee = () => {
  const { data: flashNews = [] } = useQuery({
    queryKey: ["active-flash-news"],
    queryFn: () => notificationService.getActiveFlashNews(),
    refetchInterval: 60000, // Refetch every minute
  });

  if (!flashNews || flashNews.length === 0) {
    return null;
  }

  const newsText = flashNews.map((news) => news.message).join("  •  ");

  return (
    <div style={{ position: "sticky", top: 64, zIndex: 1000 }}>
      <Alert
        message={
          <div style={{ overflow: "hidden", whiteSpace: "nowrap" }}>
            <div
              style={{
                display: "inline-block",
                paddingLeft: "100%",
                animation: "marquee 30s linear infinite",
              }}
            >
              <BellOutlined style={{ marginRight: 8 }} />
              {newsText}
            </div>
          </div>
        }
        type="info"
        banner
        closable
      />
      <style>
        {`
          @keyframes marquee {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-100%);
            }
          }
        `}
      </style>
    </div>
  );
};

export default FlashNewsMarquee;

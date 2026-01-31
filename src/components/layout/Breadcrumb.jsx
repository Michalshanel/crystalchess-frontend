// src/components/layout/Breadcrumb.jsx
import { Breadcrumb as AntBreadcrumb } from "antd";
import { Link, useLocation } from "react-router-dom";
import { HomeOutlined } from "@ant-design/icons";

const breadcrumbNameMap = {
  "/player": "Player",
  "/player/dashboard": "Dashboard",
  "/player/profile": "Profile",
  "/player/participants": "Participants",
  "/player/bookings": "Bookings",
  "/organizer": "Organizer",
  "/organizer/dashboard": "Dashboard",
  "/organizer/create-event": "Create Event",
  "/organizer/my-events": "My Events",
  "/organizer/edit-requests": "Edit Requests",
  "/admin": "Admin",
  "/admin/dashboard": "Dashboard",
  "/admin/users": "Users",
  "/admin/events": "Events",
  "/admin/bookings": "Bookings",
  "/admin/enrollments": "Enrollments",
  "/admin/flash-news": "Flash News",
  "/admin/email-templates": "Email Templates",
  "/admin/edit-requests": "Edit Requests",
  "/admin/permissions": "Permissions",
  "/admin/audit-logs": "Audit Logs",
  "/admin/settings": "Settings",
  "/payment": "Payment",
  "/payment/checkout": "Checkout",
  "/payment/success": "Success",
  "/payment/failed": "Failed",
};

const Breadcrumb = () => {
  const location = useLocation();
  const pathSnippets = location.pathname.split("/").filter((i) => i);

  const breadcrumbItems = [
    {
      title: (
        <Link to="/">
          <HomeOutlined />
        </Link>
      ),
    },
  ];

  pathSnippets.forEach((_, index) => {
    const url = `/${pathSnippets.slice(0, index + 1).join("/")}`;
    const name = breadcrumbNameMap[url];

    if (name) {
      breadcrumbItems.push({
        title:
          index === pathSnippets.length - 1 ? (
            name
          ) : (
            <Link to={url}>{name}</Link>
          ),
      });
    }
  });

  return <AntBreadcrumb style={{ margin: "16px 0" }} items={breadcrumbItems} />;
};

export default Breadcrumb;

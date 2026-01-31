// src/features/organizer/components/ParticipantListTable.jsx
import { Table, Tag } from "antd";
import { CheckCircleOutlined, ClockCircleOutlined } from "@ant-design/icons";
import dayjs from "dayjs";

const ParticipantListTable = ({ participants, loading }) => {
  // Calculate age from date of birth
  const calculateAge = (dob) => {
    if (!dob) return null;
    return dayjs().diff(dayjs(dob), "year");
  };

  const columns = [
    {
      title: "Booking Ref",
      dataIndex: "bookingReference",
      key: "bookingReference",
      render: (text) => <span style={{ fontFamily: "monospace" }}>{text || "-"}</span>,
    },
    {
      title: "Name",
      dataIndex: "fullName",
      key: "fullName",
      render: (text, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{text || record.name || "N/A"}</div>
          {record.email && (
            <div style={{ fontSize: 12, color: "#999" }}>{record.email}</div>
          )}
        </div>
      ),
    },
    {
      title: "Age",
      key: "age",
      render: (_, record) => {
        const age = record.age || calculateAge(record.dateOfBirth);
        return age || "-";
      },
    },
    {
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
      render: (gender) => {
        if (!gender) return "-";
        return gender.charAt(0).toUpperCase() + gender.slice(1).toLowerCase();
      },
    },
    {
      title: "Contact",
      dataIndex: "contactNumber",
      key: "contactNumber",
      render: (phone, record) => phone || record.phone || "-",
    },
    {
      title: "FIDE ID",
      dataIndex: "fideId",
      key: "fideId",
      render: (id) => id || "-",
    },
    {
      title: "Booking Status",
      key: "bookingStatus",
      render: (_, record) => {
        const status = record.bookingStatus || record.booking?.status || "PENDING";
        const statusLower = status.toLowerCase();
        const colors = {
          confirmed: "green",
          pending: "orange",
          cancelled: "red",
          completed: "blue",
        };
        return (
          <Tag
            color={colors[statusLower] || "default"}
            icon={
              statusLower === "confirmed" ? (
                <CheckCircleOutlined />
              ) : (
                <ClockCircleOutlined />
              )
            }
          >
            {status}
          </Tag>
        );
      },
    },
    {
      title: "Payment",
      key: "payment",
      render: (_, record) => {
        const status = record.paymentStatus || record.booking?.paymentStatus || "PENDING";
        const statusLower = status.toLowerCase();
        const colors = {
          paid: "green",
          completed: "green",
          pending: "orange",
          failed: "red",
          refunded: "purple",
        };
        return <Tag color={colors[statusLower] || "default"}>{status}</Tag>;
      },
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={participants}
      loading={loading}
      rowKey={(record) => record.participantId || record.id || record._id || Math.random()}
      pagination={{
        pageSize: 10,
        showTotal: (total) => `Total ${total} participants`,
      }}
      locale={{ emptyText: "No participants registered yet" }}
    />
  );
};

export default ParticipantListTable;

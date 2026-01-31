// src/features/player/components/ParticipantTable.jsx
import { Table, Button, Space, Tag, Popconfirm } from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
  CheckCircleOutlined,
} from "@ant-design/icons";
import dayjs from "dayjs";

const EVENT_RATED_LABELS = {
  FIDE_RATED: "FIDE Rated",
  STATE_LEVEL: "State Level",
  DISTRICT_LEVEL: "District Level",
  INTER_SCHOOL_LEVEL: "Inter School Level",
  COLLEGE_LEVEL: "College Level",
};

const ParticipantTable = ({
  participants,
  loading,
  onEdit,
  onDelete,
  onUploadDocument,
}) => {
  const getDocumentStatus = (documentUrl) => {
    if (!documentUrl) return <Tag color="default">Not Uploaded</Tag>;
    return (
      <Tag color="success" icon={<CheckCircleOutlined />}>
        Uploaded
      </Tag>
    );
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "fullName",
      key: "fullName",
      render: (text, record) => (
        <div>
          <div style={{ fontWeight: 500 }}>{text}</div>
          {record.fideId && (
            <div style={{ fontSize: 12, color: "#999" }}>FIDE: {record.fideId}</div>
          )}
        </div>
      ),
    },
    {
      title: "Age / DOB",
      key: "age",
      render: (_, record) => (
        <div>
          <div>{record.age} years</div>
          <div style={{ fontSize: 12, color: "#999" }}>
            {dayjs(record.dateOfBirth).format("MMM DD, YYYY")}
          </div>
        </div>
      ),
    },
    {
      title: "Sex",
      dataIndex: "gender",
      key: "gender",
      render: (gender) => {
        if (!gender) return "-";
        return gender.charAt(0) + gender.slice(1).toLowerCase();
      },
    },
    {
      title: "Event Rated",
      dataIndex: "eventRated",
      key: "eventRated",
      render: (eventRated) => eventRated ? EVENT_RATED_LABELS[eventRated] || eventRated : "-",
    },
    {
      title: "Contact",
      key: "contact",
      render: (_, record) => (
        <div>
          {record.contactNumber && <div>{record.contactNumber}</div>}
          {record.email && (
            <div style={{ fontSize: 12, color: "#999" }}>{record.email}</div>
          )}
          {!record.contactNumber && !record.email && "-"}
        </div>
      ),
    },
    {
      title: "Photo",
      key: "passportPhoto",
      render: (_, record) => (
        <Space>
          {getDocumentStatus(record.passportPhotoUrl)}
          <Button
            size="small"
            icon={<UploadOutlined />}
            onClick={() => onUploadDocument(record, "passportPhoto")}
          >
            Upload
          </Button>
        </Space>
      ),
    },
    {
      title: "Documents",
      key: "documents",
      render: (_, record) => (
        <Space direction="vertical" size="small">
          <Space>
            <span style={{ fontSize: 12 }}>Birth Cert:</span>
            {getDocumentStatus(record.birthCertificateUrl)}
            <Button
              size="small"
              icon={<UploadOutlined />}
              onClick={() => onUploadDocument(record, "birthCertificate")}
            />
          </Space>
          <Space>
            <span style={{ fontSize: 12 }}>Aadhar:</span>
            {getDocumentStatus(record.aadharCardUrl)}
            <Button
              size="small"
              icon={<UploadOutlined />}
              onClick={() => onUploadDocument(record, "aadharCard")}
            />
          </Space>
        </Space>
      ),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Delete Participant"
            description="Are you sure you want to delete this participant?"
            onConfirm={() => onDelete(record.participantId)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger size="small" icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={participants}
      loading={loading}
      rowKey="participantId"
      pagination={{
        pageSize: 10,
        showTotal: (total) => `Total ${total} participants`,
      }}
      scroll={{ x: 1200 }}
    />
  );
};

export default ParticipantTable;

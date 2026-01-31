// src/features/player/components/DocumentUploadModal.jsx
import { Modal, Upload, message } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import participantService from "../../../api/services/participant.service";
import { useState } from "react";

const { Dragger } = Upload;

const DocumentUploadModal = ({ open, onCancel, participant, documentType }) => {
  const [fileList, setFileList] = useState([]);
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: ({ id, type, file }) =>
      participantService.uploadDocument(id, type, file),
    onSuccess: () => {
      message.success("Document uploaded successfully!");
      queryClient.invalidateQueries({ queryKey: ["participants"] });
      setFileList([]);
      onCancel();
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to upload document"
      );
    },
  });

  const uploadProps = {
    name: "document",
    multiple: false,
    fileList,
    beforeUpload: (file) => {
      const isImage =
        file.type.startsWith("image/") || file.type === "application/pdf";
      if (!isImage) {
        message.error("You can only upload image or PDF files!");
        return false;
      }
      const isLt5M = file.size / 1024 / 1024 < 5;
      if (!isLt5M) {
        message.error("File must be smaller than 5MB!");
        return false;
      }
      setFileList([file]);
      return false;
    },
    onRemove: () => {
      setFileList([]);
    },
  };

  const handleUpload = () => {
    if (fileList.length === 0) {
      message.error("Please select a file to upload");
      return;
    }

    uploadMutation.mutate({
      id: participant.participantId,
      type: documentType,
      file: fileList[0],
    });
  };

  const getDocumentTitle = () => {
    const titles = {
      passportPhoto: "Passport Photo",
      birthCertificate: "Birth Certificate",
      aadharCard: "Aadhar Card",
    };
    return titles[documentType] || "Document";
  };

  return (
    <Modal
      title={`Upload ${getDocumentTitle()} for ${participant?.fullName}`}
      open={open}
      onCancel={onCancel}
      onOk={handleUpload}
      confirmLoading={uploadMutation.isPending}
      okText="Upload"
    >
      <Dragger {...uploadProps}>
        <p className="ant-upload-drag-icon">
          <InboxOutlined />
        </p>
        <p className="ant-upload-text">
          Click or drag file to this area to upload
        </p>
        <p className="ant-upload-hint">
          Support for image files (JPG, PNG) or PDF. Maximum file size: 5MB
        </p>
      </Dragger>
    </Modal>
  );
};

export default DocumentUploadModal;

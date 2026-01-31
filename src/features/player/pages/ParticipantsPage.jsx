// src/features/player/pages/ParticipantsPage.jsx
import { Button, Space } from "antd";
import { PlusOutlined, UserAddOutlined } from "@ant-design/icons";
import { useState } from "react";
import PageHeader from "../../../components/shared/PageHeader";
import ParticipantTable from "../components/ParticipantTable";
import ParticipantFormModal from "../components/ParticipantFormModal";
import DocumentUploadModal from "../components/DocumentUploadModal";
import useParticipants from "../hooks/useParticipants";
import EmptyState from "../../../components/shared/EmptyState";

const ParticipantsPage = () => {
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [selectedParticipant, setSelectedParticipant] = useState(null);
  const [documentType, setDocumentType] = useState(null);

  const {
    participants,
    isLoading,
    createParticipant,
    updateParticipant,
    deleteParticipant,
  } = useParticipants();

  const handleCreate = () => {
    setSelectedParticipant(null);
    setIsFormModalOpen(true);
  };

  const handleEdit = (participant) => {
    setSelectedParticipant(participant);
    setIsFormModalOpen(true);
  };

  const handleDelete = (id) => {
    deleteParticipant.mutate(id);
  };

  const handleUploadDocument = (participant, type) => {
    setSelectedParticipant(participant);
    setDocumentType(type);
    setIsDocModalOpen(true);
  };

  const handleFormSubmit = (values) => {
    if (selectedParticipant) {
      updateParticipant.mutate(
        { id: selectedParticipant.participantId, data: values },
        {
          onSuccess: () => {
            setIsFormModalOpen(false);
            setSelectedParticipant(null);
          },
        }
      );
    } else {
      createParticipant.mutate(values, {
        onSuccess: () => {
          setIsFormModalOpen(false);
        },
      });
    }
  };

  return (
    <>
      <PageHeader
        title="My Participants"
        subtitle="Manage participant information and documents"
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
            Add Participant
          </Button>
        }
      />

      {!isLoading && participants.length === 0 ? (
        <EmptyState
          icon={<UserAddOutlined style={{ fontSize: 64 }} />}
          description="No participants added yet"
          actionText="Add Your First Participant"
          onAction={handleCreate}
        />
      ) : (
        <ParticipantTable
          participants={participants}
          loading={isLoading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onUploadDocument={handleUploadDocument}
        />
      )}

      <ParticipantFormModal
        open={isFormModalOpen}
        onCancel={() => {
          setIsFormModalOpen(false);
          setSelectedParticipant(null);
        }}
        onSubmit={handleFormSubmit}
        initialValues={selectedParticipant}
        loading={createParticipant.isPending || updateParticipant.isPending}
      />

      <DocumentUploadModal
        open={isDocModalOpen}
        onCancel={() => {
          setIsDocModalOpen(false);
          setSelectedParticipant(null);
          setDocumentType(null);
        }}
        participant={selectedParticipant}
        documentType={documentType}
      />
    </>
  );
};

export default ParticipantsPage;

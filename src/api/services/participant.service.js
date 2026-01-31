// src/api/services/participant.service.js
import apiClient from "../axios.config";

const participantService = {
  // Create Participant
  createParticipant: async (data) => {
    const response = await apiClient.post("/participants", data);
    return response.data;
  },

  // Get All Participants (User's participants)
  getParticipants: async (params) => {
    const response = await apiClient.get("/participants", { params });
    return response.data;
  },

  // Get Participant by ID
  getParticipantById: async (id) => {
    const response = await apiClient.get(`/participants/${id}`);
    return response.data;
  },

  // Update Participant
  updateParticipant: async (id, data) => {
    const response = await apiClient.put(`/participants/${id}`, data);
    return response.data;
  },

  // Delete Participant
  deleteParticipant: async (id) => {
    const response = await apiClient.delete(`/participants/${id}`);
    return response.data;
  },

  // Upload Participant Document
  uploadDocument: async (id, type, file) => {
    const formData = new FormData();
    formData.append("document", file);

    const response = await apiClient.post(
      `/participants/${id}/documents/${type}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return response.data;
  },

  // Get Participant Bookings
  getParticipantBookings: async (id, params) => {
    const response = await apiClient.get(`/participants/${id}/bookings`, {
      params,
    });
    return response.data;
  },

  // Verify Participant Document
  verifyDocument: async (id, type) => {
    const response = await apiClient.post(
      `/participants/${id}/documents/${type}/verify`
    );
    return response.data;
  },

  // Get Participant Statistics
  getParticipantStats: async (id) => {
    const response = await apiClient.get(`/participants/${id}/statistics`);
    return response.data;
  },
};

export default participantService;

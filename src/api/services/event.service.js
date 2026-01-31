// src/api/services/event.service.js
import apiClient from "../axios.config";

const eventService = {
  // Public Event APIs

  // Get All Events (Public)
  getEvents: async (params) => {
    const response = await apiClient.get("/events", { params });
    return response.data;
  },

  // Get Featured Events
  getFeaturedEvents: async () => {
    const response = await apiClient.get("/events/featured");
    return response.data;
  },

  // Get Event by ID (Public)
  getEventById: async (id) => {
    const response = await apiClient.get(`/events/${id}`);
    return response.data;
  },

  // Search Events
  searchEvents: async (searchTerm, filters) => {
    const response = await apiClient.get("/events/search", {
      params: { q: searchTerm, ...filters },
    });
    return response.data;
  },

  // Organizer Event APIs

  // Create Event (Organizer)
  createEvent: async (data) => {
    const response = await apiClient.post("/events", data);
    return response.data;
  },

  // Get My Events (Organizer)
  getMyEvents: async (params) => {
    const response = await apiClient.get("/events/my-events", { params });
    return response.data;
  },

  // Get Organizer Statistics
  getOrganizerStats: async () => {
    const response = await apiClient.get("/events/organizer-stats");
    return response.data;
  },

  // Update Event (Organizer)
  updateEvent: async (id, data) => {
    const response = await apiClient.put(`/events/${id}`, data);
    return response.data;
  },

  // Upload Event Image
  uploadEventImage: async (id, file) => {
    const formData = new FormData();
    formData.append("eventImage", file);

    const response = await apiClient.post(`/events/${id}/image`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  // Upload Rules Document
  uploadRulesDocument: async (id, file) => {
    const formData = new FormData();
    formData.append("rulesPdf", file);

    const response = await apiClient.post(`/events/${id}/rules`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  // Submit Edit Request
  submitEditRequest: async (id, data) => {
    const response = await apiClient.post(`/events/${id}/edit-request`, data);
    return response.data;
  },

  // Get Edit Requests (Organizer)
  getEditRequests: async (params) => {
    const response = await apiClient.get("/events/edit-requests", { params });
    return response.data;
  },

  // Get Event Participants (Organizer)
  getEventParticipants: async (id, params) => {
    const response = await apiClient.get(`/events/${id}/participants`, {
      params,
    });
    return response.data;
  },

  // Get Event Statistics (Organizer)
  getEventStatistics: async (id) => {
    const response = await apiClient.get(`/events/${id}/statistics`);
    return response.data;
  },

  // Cancel Event (Organizer)
  cancelEvent: async (id, reason) => {
    const response = await apiClient.post(`/events/${id}/cancel`, { reason });
    return response.data;
  },

  // Publish Event (Organizer)
  publishEvent: async (id) => {
    const response = await apiClient.post(`/events/${id}/publish`);
    return response.data;
  },

  // Get Event Categories
  getEventCategories: async () => {
    const response = await apiClient.get("/events/categories");
    return response.data;
  },
};

export default eventService;

// src/api/services/admin.service.js
import apiClient from "../axios.config";

const adminService = {
  // Dashboard
  getDashboardStats: async () => {
    const response = await apiClient.get("/admin/dashboard");
    return response.data;
  },

  // User Management
  getUsers: async (params) => {
    const response = await apiClient.get("/admin/users", { params });
    // console.log(response.data, "adminService getUsers");
    return response.data;
  },

  createUser: async (data) => {
    const response = await apiClient.post("/admin/users", data);
    return response.data;
  },
  // Update user details
  updateUser: (userId, data) => {
    return apiClient.put(`/admin/users/${userId}`, data);
  },

  updateUserStatus: async (userId, status, remarks) => {
    const response = await apiClient.put(`/admin/users/${userId}/status`, {
      status,
      remarks,
    });
    return response.data;
  },

  approveOrganizer: async (userId, { approved = true, rejectionReason } = {}) => {
    const body = { approved };
    // Only include rejectionReason when rejecting (approved: false)
    if (!approved && rejectionReason) {
      body.rejectionReason = rejectionReason;
    }
    const response = await apiClient.post(
      `/admin/users/${userId}/approve-organizer`,
      body,
    );
    return response.data;
  },

  deleteUser: async (userId) => {
    const response = await apiClient.delete(`/admin/users/${userId}`);
    return response.data;
  },

  // Event Management
  getAdminEvents: async (params) => {
    const response = await apiClient.get("/admin/events", { params });
    // console.log(response.data, "adminService getAdminEvents");
    return response;
  },

  toggleFeaturedEvent: async (eventId) => {
    const response = await apiClient.put(`/admin/events/${eventId}/featured`);
    return response.data;
  },

  setFeaturedEvent: async (eventId, { isFeatured }) => {
    const response = await apiClient.put(`/admin/events/${eventId}/featured`, {
      isFeatured,
    });
    return response.data;
  },

  deleteEvent: async (eventId) => {
    const response = await apiClient.delete(`/admin/events/${eventId}`);
    return response.data;
  },

  updateEvent: async (eventId, data) => {
    // Axios interceptor already unwraps response.data
    const response = await apiClient.put(`/admin/events/${eventId}`, data);
    return response;
  },

  approveEvent: async (eventId) => {
    const response = await apiClient.post(`/admin/events/${eventId}/approve`);
    return response.data;
  },

  // Edit Requests Management
  getEditRequests: async (params) => {
    // Axios interceptor already unwraps response.data, so 'response' IS the data object
    const response = await apiClient.get("/admin/edit-requests", { params });
    return response; // Return full object with { success, message, data, pagination }
  },

  handleEditRequest: async (requestId, data) => {
    const response = await apiClient.put(`/admin/edit-requests/${requestId}`, data);
    return response.data;
  },

  approveEditRequest: async (requestId, remarks) => {
    const response = await apiClient.put(`/admin/edit-requests/${requestId}`, {
      status: "APPROVED",
      remarks,
    });
    return response.data;
  },

  rejectEditRequest: async (requestId, reason) => {
    const response = await apiClient.put(`/admin/edit-requests/${requestId}`, {
      status: "REJECTED",
      reason,
    });
    return response.data;
  },

  // Participant Management
  getParticipantDetails: async (participantId) => {
    const response = await apiClient.get(
      `/admin/participants/${participantId}`,
    );
    return response.data;
  },

  verifyParticipantDocument: async (participantId, documentType) => {
    const response = await apiClient.post(
      `/admin/participants/${participantId}/verify-document`,
      { documentType },
    );
    return response.data;
  },

  // Booking Management
  getAllBookings: async (params) => {
    // Axios interceptor already unwraps response.data, so response IS the data object
    const response = await apiClient.get("/admin/bookings", { params });
    // Return full response object with { data: bookings[], pagination: {} }
    return {
      bookings: response.data || [],
      pagination: response.pagination || {},
    };
  },

  exportBookings: async (params) => {
    const response = await apiClient.get("/admin/bookings/export", {
      params,
      responseType: "blob",
    });
    return response;
  },

  updateBookingStatus: async (bookingId, status, remarks) => {
    const response = await apiClient.put(
      `/admin/bookings/${bookingId}/status`,
      {
        status,
        remarks,
      },
    );
    return response.data;
  },

  // Audit Logs
  getAuditLogs: async (params) => {
    // Clean params - remove undefined and empty string values
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(
        ([, value]) => value !== undefined && value !== ""
      )
    );
    // Axios interceptor already unwraps response.data, so response contains the full object
    const response = await apiClient.get("/admin/audit-logs", {
      params: cleanParams,
    });
    // Return full response with logs array and pagination
    return {
      logs: response.data || [],
      pagination: response.pagination || {},
    };
  },

  exportAuditLogs: async (params) => {
    const response = await apiClient.get("/admin/audit-logs/export", {
      params,
      responseType: "blob",
    });
    return response.data;
  },

  // System Settings
  getSystemSettings: async () => {
    const response = await apiClient.get("/admin/settings");
    return response.data;
  },

  updateSystemSettings: async (settings) => {
    const response = await apiClient.put("/admin/settings", settings);
    return response.data;
  },

  // Permissions Management
  getUserPermissions: async (userId) => {
    const response = await apiClient.get(`/admin/users/${userId}/permissions`);
    return response.data;
  },

  updateUserPermissions: async (userId, permissions) => {
    const response = await apiClient.put(`/admin/users/${userId}/permissions`, {
      permissions,
    });
    return response.data;
  },

  // Analytics & Reports
  getRevenueReport: async (params) => {
    const response = await apiClient.get("/admin/reports/revenue", { params });
    return response.data;
  },

  getEventReport: async (params) => {
    const response = await apiClient.get("/admin/reports/events", { params });
    return response.data;
  },

  getUserReport: async (params) => {
    const response = await apiClient.get("/admin/reports/users", { params });
    return response.data;
  },

  exportReport: async (reportType, params) => {
    const response = await apiClient.get(
      `/admin/reports/${reportType}/export`,
      {
        params,
        responseType: "blob",
      },
    );
    return response.data;
  },
};

export default adminService;

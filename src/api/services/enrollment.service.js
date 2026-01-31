// src/api/services/enrollment.service.js
import apiClient from "../axios.config";

const enrollmentService = {
  // Submit Enrollment Application (Public - no authentication required)
  submitEnrollment: async (data) => {
    const response = await apiClient.post("/enrollments", data);
    return response;
  },

  // Get All Enrollments (Admin only)
  getEnrollments: async (params) => {
    // Clean params - remove undefined and empty string values
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(
        ([, value]) => value !== undefined && value !== ""
      )
    );
    // Axios interceptor already unwraps response.data
    const response = await apiClient.get("/enrollments", { params: cleanParams });
    return {
      enrollments: response.data || [],
      pagination: response.pagination || {},
    };
  },

  // Get Enrollment by ID (Admin only)
  getEnrollmentById: async (id) => {
    const response = await apiClient.get(`/enrollments/${id}`);
    return response.data;
  },

  // Update Enrollment Status (Admin only)
  updateEnrollmentStatus: async (id, status, remarks) => {
    const response = await apiClient.put(`/enrollments/${id}`, {
      status,
      remarks,
    });
    return response.data;
  },

  // Delete Enrollment (Admin only)
  deleteEnrollment: async (id) => {
    const response = await apiClient.delete(`/enrollments/${id}`);
    return response.data;
  },

  // Get My Enrollment Status
  getMyEnrollment: async () => {
    const response = await apiClient.get("/enrollments/my-enrollment");
    return response.data;
  },

  // Get Enrollment Statistics (Admin)
  getEnrollmentStatistics: async () => {
    const response = await apiClient.get("/enrollments/statistics");
    return response.data;
  },

  // Download Enrollment Document
  downloadDocument: async (id, documentType) => {
    const response = await apiClient.get(
      `/enrollments/${id}/documents/${documentType}`,
      {
        responseType: "blob",
      },
    );
    return response.data;
  },

  // Approve Enrollment (Admin)
  approveEnrollment: async (id, remarks) => {
    const response = await apiClient.post(`/enrollments/${id}/approve`, {
      remarks,
    });
    return response.data;
  },

  // Reject Enrollment (Admin)
  rejectEnrollment: async (id, reason) => {
    const response = await apiClient.post(`/enrollments/${id}/reject`, {
      reason,
    });
    return response.data;
  },
};

export { enrollmentService };
export default enrollmentService;

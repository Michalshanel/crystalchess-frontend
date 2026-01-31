// src/api/services/booking.service.js
import apiClient from "../axios.config";

const bookingService = {
  // Create Booking
  createBooking: async (data) => {
    const response = await apiClient.post("/bookings", data);
    return response.data;
  },

  // Get All Bookings (User's bookings)
  getBookings: async (params) => {
    // axios interceptor returns the full API response { success, message, data, pagination }
    const response = await apiClient.get("/bookings", { params });
    return response?.data || [];
  },

  // Get Booking by ID
  getBookingById: async (id) => {
    const response = await apiClient.get(`/bookings/${id}`);
    return response.data;
  },

  // Cancel Booking
  cancelBooking: async (id, reason) => {
    const response = await apiClient.post(`/bookings/${id}/cancel`, { reason });
    return response.data;
  },

  // Confirm Payment (demo/simulation)
  confirmPayment: async (id, paymentMethod) => {
    const response = await apiClient.post(`/bookings/${id}/confirm-payment`, { paymentMethod });
    return response.data;
  },

  // Get Booking Summary
  getBookingSummary: async (eventId, participants) => {
    const response = await apiClient.post("/bookings/summary", {
      eventId,
      participants,
    });
    return response.data;
  },

  // Apply Promo Code
  applyPromoCode: async (bookingId, promoCode) => {
    const response = await apiClient.post(
      `/bookings/${bookingId}/apply-promo`,
      {
        promoCode,
      }
    );
    return response.data;
  },

  // Get Booking Statistics
  getBookingStatistics: async () => {
    const response = await apiClient.get("/bookings/statistics");
    return response.data;
  },

  // Download Booking Receipt
  downloadReceipt: async (id) => {
    const response = await apiClient.get(`/bookings/${id}/receipt`, {
      responseType: "blob",
    });
    return response.data;
  },

  // Request Booking Refund
  requestRefund: async (id, reason) => {
    const response = await apiClient.post(`/bookings/${id}/refund`, { reason });
    return response.data;
  },

  // Get Booking Timeline
  getBookingTimeline: async (id) => {
    const response = await apiClient.get(`/bookings/${id}/timeline`);
    return response.data;
  },

  // Update Booking Status (Admin/Organizer)
  updateBookingStatus: async (id, status, remarks) => {
    const response = await apiClient.put(`/bookings/${id}/status`, {
      status,
      remarks,
    });
    return response.data;
  },
};

export { bookingService };
export default bookingService;

// src/api/services/payment.service.js
import apiClient from "../axios.config";

const paymentService = {
  // Create Razorpay Order
  createOrder: async (bookingId) => {
    const response = await apiClient.post("/payments/create-order", {
      bookingId,
    });
    return response.data;
  },

  // Verify Payment
  verifyPayment: async (paymentData) => {
    const response = await apiClient.post("/payments/verify", paymentData);
    return response.data;
  },

  // Record Offline Payment (Admin/Organizer)
  recordOfflinePayment: async (data) => {
    const response = await apiClient.post("/payments/offline", data);
    return response.data;
  },

  // Get Payment by Booking ID
  getPaymentByBooking: async (bookingId) => {
    const response = await apiClient.get(`/payments/booking/${bookingId}`);
    return response.data;
  },

  // Get Payment Details
  getPaymentDetails: async (paymentId) => {
    const response = await apiClient.get(`/payments/${paymentId}`);
    return response.data;
  },

  // Get Payment Methods
  getPaymentMethods: async () => {
    const response = await apiClient.get("/payments/methods");
    return response.data;
  },

  // Process Refund (Admin)
  processRefund: async (paymentId, amount, reason) => {
    const response = await apiClient.post(`/payments/${paymentId}/refund`, {
      amount,
      reason,
    });
    return response.data;
  },

  // Get Payment History
  getPaymentHistory: async (params) => {
    const response = await apiClient.get("/payments/history", { params });
    return response.data;
  },

  // Get Payment Statistics
  getPaymentStatistics: async (params) => {
    const response = await apiClient.get("/payments/statistics", { params });
    return response.data;
  },

  // Download Payment Invoice
  downloadInvoice: async (paymentId) => {
    const response = await apiClient.get(`/payments/${paymentId}/invoice`, {
      responseType: "blob",
    });
    return response.data;
  },

  // Verify Razorpay Signature
  verifySignature: async (data) => {
    const response = await apiClient.post("/payments/verify-signature", data);
    return response.data;
  },
};

export { paymentService };
export default paymentService;

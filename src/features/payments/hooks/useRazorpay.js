// src/features/payments/hooks/useRazorpay.js
import { useState, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { paymentService } from "@/api/services/payment.service";
import { loadRazorpayScript, initializeRazorpayPayment } from "@/lib/razorpay";
import { message } from "antd";

const useRazorpay = () => {
  const [isProcessing, setIsProcessing] = useState(false);

  // Create Razorpay order mutation
  const createOrderMutation = useMutation({
    mutationFn: paymentService.createRazorpayOrder,
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to create payment order"
      );
    },
  });

  // Verify payment mutation
  const verifyPaymentMutation = useMutation({
    mutationFn: paymentService.verifyPayment,
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Payment verification failed"
      );
    },
  });

  /**
   * Initialize Razorpay payment
   * @param {Object} options - Payment options
   * @param {number} options.bookingId - Booking ID
   * @param {number} options.amount - Payment amount
   * @param {string} options.bookingReference - Booking reference
   * @param {string} options.userName - User name
   * @param {string} options.userEmail - User email
   * @param {string} options.userPhone - User phone
   * @param {Function} options.onSuccess - Success callback
   * @param {Function} options.onFailure - Failure callback
   */
  const initializePayment = useCallback(
    async (options) => {
      const {
        bookingId,
        amount,
        bookingReference,
        userName,
        userEmail,
        userPhone,
        onSuccess,
        onFailure,
      } = options;

      try {
        setIsProcessing(true);

        // Load Razorpay script
        const isScriptLoaded = await loadRazorpayScript();
        if (!isScriptLoaded) {
          throw new Error("Failed to load Razorpay SDK");
        }

        // Create Razorpay order on backend
        const orderResponse = await createOrderMutation.mutateAsync({
          bookingId,
        });
        const orderData = orderResponse.data;

        if (!orderData || !orderData.orderId) {
          throw new Error("Failed to create payment order");
        }

        // Initialize Razorpay payment
        await initializeRazorpayPayment({
          orderId: orderData.orderId,
          amount: orderData.amount,
          currency: orderData.currency || "INR",
          bookingReference,
          userName,
          userEmail,
          userPhone,
          onSuccess: (paymentResponse) => {
            setIsProcessing(false);
            if (onSuccess) {
              onSuccess(paymentResponse);
            }
          },
          onFailure: (error) => {
            setIsProcessing(false);
            if (onFailure) {
              onFailure(error);
            }
          },
        });
      } catch (error) {
        setIsProcessing(false);
        console.error("Payment initialization error:", error);

        if (onFailure) {
          onFailure({
            code: "INITIALIZATION_FAILED",
            description: error.message || "Failed to initialize payment",
          });
        }

        throw error;
      }
    },
    [createOrderMutation]
  );

  /**
   * Verify payment on backend
   * @param {Object} paymentData - Payment data from Razorpay
   * @param {string} paymentData.razorpayOrderId - Razorpay order ID
   * @param {string} paymentData.razorpayPaymentId - Razorpay payment ID
   * @param {string} paymentData.razorpaySignature - Razorpay signature
   */
  const verifyPayment = useCallback(
    async (paymentData) => {
      try {
        const response = await verifyPaymentMutation.mutateAsync(paymentData);
        return response.data;
      } catch (error) {
        console.error("Payment verification error:", error);
        throw error;
      }
    },
    [verifyPaymentMutation]
  );

  /**
   * Record offline payment
   * @param {Object} offlineData - Offline payment data
   * @param {number} offlineData.bookingId - Booking ID
   * @param {string} offlineData.transactionReference - Transaction reference
   * @param {string} offlineData.paymentMode - Payment mode (Cash, Bank Transfer, etc.)
   * @param {string} offlineData.notes - Additional notes
   */
  const recordOfflinePayment = useCallback(async (offlineData) => {
    try {
      const response = await paymentService.recordOfflinePayment(offlineData);
      message.success("Offline payment recorded successfully");
      return response.data;
    } catch (error) {
      console.error("Offline payment error:", error);
      message.error(
        error.response?.data?.message || "Failed to record offline payment"
      );
      throw error;
    }
  }, []);

  /**
   * Get payment details for a booking
   * @param {number} bookingId - Booking ID
   */
  const getPaymentDetails = useCallback(async (bookingId) => {
    try {
      const response = await paymentService.getPaymentDetails(bookingId);
      return response.data;
    } catch (error) {
      console.error("Failed to fetch payment details:", error);
      throw error;
    }
  }, []);

  return {
    // State
    isProcessing,
    isCreatingOrder: createOrderMutation.isLoading,
    isVerifying: verifyPaymentMutation.isLoading,

    // Actions
    initializePayment,
    verifyPayment,
    recordOfflinePayment,
    getPaymentDetails,

    // Mutation objects (for advanced usage)
    createOrderMutation,
    verifyPaymentMutation,
  };
};

export default useRazorpay;

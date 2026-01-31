// src/features/payments/components/RazorpayButton.jsx
import { useState } from "react";
import { Button, message } from "antd";
import { CreditCardOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import useRazorpay from "../hooks/useRazorpay";
import { PAYMENT_ROUTES } from "@/routes/routePaths";

const RazorpayButton = ({
  bookingId,
  amount,
  bookingReference,
  userName,
  userEmail,
  userPhone,
  onSuccess,
  onFailure,
}) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { initializePayment, verifyPayment } = useRazorpay();

  const handlePayment = async () => {
    setLoading(true);

    try {
      // Initialize Razorpay payment
      await initializePayment({
        bookingId,
        amount,
        bookingReference,
        userName,
        userEmail,
        userPhone,
        onSuccess: async (paymentData) => {
          try {
            // Verify payment on backend
            await verifyPayment({
              razorpayOrderId: paymentData.razorpayOrderId,
              razorpayPaymentId: paymentData.razorpayPaymentId,
              razorpaySignature: paymentData.razorpaySignature,
            });

            message.success("Payment successful!");

            // Call custom success handler if provided
            if (onSuccess) {
              onSuccess(paymentData);
            }

            // Navigate to success page
            navigate(PAYMENT_ROUTES.SUCCESS.replace(":bookingId", bookingId));
          } catch (error) {
            message.error("Payment verification failed");
            navigate(PAYMENT_ROUTES.FAILED.replace(":bookingId", bookingId));
          }
        },
        onFailure: (error) => {
          console.error("Payment failed:", error);
          message.error(
            error.description || "Payment failed. Please try again."
          );

          // Call custom failure handler if provided
          if (onFailure) {
            onFailure(error);
          }

          // Navigate to failure page
          navigate(PAYMENT_ROUTES.FAILED.replace(":bookingId", bookingId));
        },
      });
    } catch (error) {
      console.error("Payment initialization error:", error);
      message.error("Failed to initialize payment. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      type="primary"
      size="large"
      block
      icon={<CreditCardOutlined />}
      onClick={handlePayment}
      loading={loading}
    >
      Pay ₹{amount?.toFixed(2)}
    </Button>
  );
};

export default RazorpayButton;

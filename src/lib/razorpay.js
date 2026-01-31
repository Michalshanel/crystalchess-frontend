import { RAZORPAY_KEY_ID, APP_NAME } from "./constants";

// Load Razorpay script
export const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => {
      resolve(true);
    };
    script.onerror = () => {
      resolve(false);
    };
    document.body.appendChild(script);
  });
};

// Initialize Razorpay payment
export const initializeRazorpayPayment = async (options) => {
  const {
    orderId,
    amount,
    currency = "INR",
    bookingReference,
    userName,
    userEmail,
    userPhone,
    onSuccess,
    onFailure,
  } = options;

  // Load Razorpay script
  const isLoaded = await loadRazorpayScript();

  if (!isLoaded) {
    throw new Error("Failed to load Razorpay SDK");
  }

  // Razorpay options
  const razorpayOptions = {
    key: RAZORPAY_KEY_ID,
    amount: amount * 100, // Razorpay expects amount in paise
    currency: currency,
    order_id: orderId,
    name: APP_NAME,
    description: `Booking Payment - ${bookingReference}`,
    image: "/logo.png",
    prefill: {
      name: userName,
      email: userEmail,
      contact: userPhone,
    },
    theme: {
      color: "#1890ff",
    },
    handler: function (response) {
      // Payment successful
      onSuccess({
        razorpayOrderId: response.razorpay_order_id,
        razorpayPaymentId: response.razorpay_payment_id,
        razorpaySignature: response.razorpay_signature,
      });
    },
    modal: {
      ondismiss: function () {
        // User closed the payment modal
        onFailure({
          code: "PAYMENT_CANCELLED",
          description: "Payment was cancelled by user",
        });
      },
    },
  };

  // Initialize Razorpay
  const razorpayInstance = new window.Razorpay(razorpayOptions);

  // Handle payment failure
  razorpayInstance.on("payment.failed", function (response) {
    onFailure({
      code: response.error.code,
      description: response.error.description,
      source: response.error.source,
      step: response.error.step,
      reason: response.error.reason,
    });
  });

  // Open payment modal
  razorpayInstance.open();
};

// Verify payment signature (for frontend validation)
export const verifyPaymentSignature = (orderId, paymentId, signature) => {
  // This is just a client-side check
  // Actual verification must be done on backend
  return orderId && paymentId && signature;
};

// Format amount for display
export const formatRazorpayAmount = (amount) => {
  return (amount / 100).toFixed(2);
};

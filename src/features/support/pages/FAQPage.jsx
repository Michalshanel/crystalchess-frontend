// src/features/support/pages/FAQPage.jsx
import { Card, Input, Space } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { useState } from "react";
import PageHeader from "@/components/shared/PageHeader";
import FAQAccordion from "../components/FAQAccordion";

const { Search } = Input;

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const faqCategories = [
    {
      category: "General",
      faqs: [
        {
          question: "What is Crystal Chess?",
          answer:
            "Crystal Chess is a comprehensive tournament management platform for chess events. We provide tools for organizing tournaments, managing registrations, and facilitating payments.",
        },
        {
          question: "How do I create an account?",
          answer:
            'Click on the "Register" button in the top-right corner. Choose whether you want to register as a Player or Organizer, fill in your details, and verify your email address.',
        },
        {
          question: "Is registration free?",
          answer:
            "Yes, registration is completely free for both players and organizers. We only charge a small platform fee for offline event bookings.",
        },
      ],
    },
    {
      category: "For Players",
      faqs: [
        {
          question: "How do I register for a tournament?",
          answer:
            "Browse available events, select the tournament you want to participate in, add participants, and complete the payment process to confirm your registration.",
        },
        {
          question: "Can I register multiple participants?",
          answer:
            "Yes! You can add multiple participants (children, family members) to your account and register them all for the same or different tournaments.",
        },
        {
          question: "What documents do I need to upload?",
          answer:
            "For each participant, you need to upload: Passport-size photo, Birth Certificate (for age verification), and Aadhar Card (optional). FIDE ID is required for FIDE-rated tournaments.",
        },
        {
          question: "How do I cancel my booking?",
          answer:
            'Go to "My Bookings", select the booking you want to cancel, and click the "Cancel" button. Refund policy depends on the event organizer\'s terms.',
        },
        {
          question: "What payment methods are accepted?",
          answer:
            "We accept online payments through Razorpay (UPI, Cards, Net Banking) and offline payments (Cash at venue, Bank Transfer). Availability depends on event settings.",
        },
      ],
    },
    {
      category: "For Organizers",
      faqs: [
        {
          question: "How do I become an organizer?",
          answer:
            "Register as an Organizer, provide your organization details, and wait for admin approval. Once approved, you can start creating events.",
        },
        {
          question: "How long does organizer approval take?",
          answer:
            "Admin approval typically takes 1-2 business days. You'll receive an email notification once your account is approved.",
        },
        {
          question: "Can I edit my event after creation?",
          answer:
            "Direct editing is disabled to maintain data integrity. You can submit an edit request to the admin, who will review and approve changes.",
        },
        {
          question: "How do I delete an event?",
          answer:
            "Submit a deletion request through the Edit Requests section. Admin will verify that there are no confirmed bookings before approving deletion.",
        },
        {
          question: "How do I view registered participants?",
          answer:
            'Go to "My Events", select your event, and click "View Participants" to see all registered players, their categories, and payment status.',
        },
      ],
    },
    {
      category: "Payments & Refunds",
      faqs: [
        {
          question: "Is the platform fee refundable?",
          answer:
            "Platform fees (₹10 per participant for offline events) are non-refundable. Event entry fees refund policy is set by the event organizer.",
        },
        {
          question: "When will I receive my refund?",
          answer:
            "Refunds are processed within 7-10 business days after cancellation approval. The amount will be credited to your original payment method.",
        },
        {
          question: "Why did my payment fail?",
          answer:
            "Common reasons include insufficient funds, incorrect card details, bank issues, or payment gateway timeouts. You can retry payment anytime before the event.",
        },
        {
          question: "Can I get a receipt for my payment?",
          answer:
            'Yes, payment receipts are automatically sent to your registered email. You can also download them from the "My Bookings" section.',
        },
      ],
    },
    {
      category: "Technical Support",
      faqs: [
        {
          question: "I forgot my password. What should I do?",
          answer:
            'Click "Forgot Password" on the login page, enter your email, and follow the instructions sent to your email to reset your password.',
        },
        {
          question: "I'm not receiving verification emails.",
          answer:
            'Check your spam/junk folder. If you still don\'t see it, click "Resend Verification Email" on the login page. Ensure your email address is correct.',
        },
        {
          question: "The website is not loading properly.",
          answer:
            "Try clearing your browser cache, updating your browser to the latest version, or switching to a different browser (Chrome, Firefox, Safari recommended).",
        },
        {
          question: "How do I contact support?",
          answer:
            "Visit the Contact page to send us a message, or email us at support@crystalchess.com. We respond within 24 hours on business days.",
        },
      ],
    },
  ];

  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      faqs: category.faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    }))
    .filter((category) => category.faqs.length > 0);

  return (
    <>
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about Crystal Chess"
      />

      <Card>
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          <Search
            placeholder="Search FAQs..."
            allowClear
            size="large"
            prefix={<SearchOutlined />}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ maxWidth: 600 }}
          />

          {filteredCategories.length > 0 ? (
            filteredCategories.map((category) => (
              <FAQAccordion
                key={category.category}
                category={category.category}
                faqs={category.faqs}
              />
            ))
          ) : (
            <div
              style={{ textAlign: "center", padding: "40px 0", color: "#999" }}
            >
              No FAQs found matching your search.
            </div>
          )}
        </Space>
      </Card>
    </>
  );
};

export default FAQPage;

/* eslint-disable react/no-unescaped-entities */
// src/features/enrollments/pages/EnrollmentFormPage.jsx
import { Card, Result, Button } from "antd";
import { CheckCircleOutlined, HomeOutlined } from "@ant-design/icons";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PublicHeader from "../../../components/layout/PublicHeader";
import PageHeader from "../../../components/shared/PageHeader";
import EnrollmentStepsForm from "../components/EnrollmentStepsForm";
import { PUBLIC_ROUTES } from "@/routes/routePaths";

const EnrollmentFormPage = () => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [enrollmentData, setEnrollmentData] = useState(null);

  const handleSuccess = (data) => {
    setEnrollmentData(data);
    setSubmitted(true);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (submitted) {
    return (
      <>
        <PublicHeader />
        <div style={{ maxWidth: 800, margin: "40px auto", padding: "0 24px" }}>
        <Result
          status="success"
          icon={<CheckCircleOutlined style={{ color: "#52c41a" }} />}
          title="Enrollment Request Submitted Successfully!"
          subTitle={
            <div style={{ marginTop: 16 }}>
              <p>Thank you for your interest in our chess classes!</p>
              <p>
                We have received your enrollment request for{" "}
                <strong>{enrollmentData?.className}</strong>.
              </p>
              <p>
                Our team will review your application and get back to you within
                2-3 business days.
              </p>
              <p style={{ marginTop: 16 }}>
                A confirmation email has been sent to{" "}
                <strong>{enrollmentData?.studentEmail}</strong>
              </p>
            </div>
          }
          extra={[
            <Button
              key="home"
              type="primary"
              icon={<HomeOutlined />}
              onClick={() => navigate(PUBLIC_ROUTES.HOME)}
              size="large"
            >
              Back to Home
            </Button>,
            <Button
              key="another"
              onClick={() => {
                setSubmitted(false);
                setEnrollmentData(null);
              }}
            >
              Submit Another Request
            </Button>,
          ]}
        />

        <Card style={{ marginTop: 24 }}>
          <div style={{ textAlign: "center" }}>
            <h3>What Happens Next?</h3>
            <div style={{ textAlign: "left", marginTop: 16 }}>
              <p>✅ Our team will review your enrollment request</p>
              <p>✅ You will receive an email with approval status</p>
              <p>
                ✅ Once approved, you'll receive class schedule and payment
                details
              </p>
              <p>
                ✅ For urgent queries, contact us at: support@crystalchess.com
              </p>
            </div>
          </div>
        </Card>
        </div>
      </>
    );
  }

  return (
    <>
      <PublicHeader />
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "24px" }}>
        <PageHeader
          title="Chess Class Enrollment"
          subtitle="Join our professional chess training program"
        />
        <Card>
          <div style={{ marginBottom: 24 }}>
            <h3>About Our Chess Classes</h3>
            <p>
              Crystal Chess Academy offers comprehensive chess training for all
              age groups and skill levels. Our experienced coaches will help you
              master the game through structured lessons, practice sessions, and
              tournament preparation.
            </p>
            <div
              style={{
                background: "#f0f2f5",
                padding: 16,
                borderRadius: 8,
                marginTop: 16,
              }}
            >
              <strong>What We Offer:</strong>
              <ul>
                <li>Beginner to Advanced level training</li>
                <li>
                  Flexible class timings (Morning, Afternoon, Evening, Weekend)
                </li>
                <li>Small batch sizes for personalized attention</li>
                <li>Regular tournaments and practice sessions</li>
                <li>FIDE rated coaches</li>
              </ul>
            </div>
          </div>

          <EnrollmentStepsForm onSuccess={handleSuccess} />
        </Card>
        </div>
    </>
  );
};

export default EnrollmentFormPage;

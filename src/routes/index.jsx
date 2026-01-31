// src/routes/index.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { Spin } from "antd";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";
import AppLayout from "../components/layout/AppLayout";
import {
  PUBLIC_ROUTES,
  AUTH_ROUTES,
  PLAYER_ROUTES,
  ORGANIZER_ROUTES,
  ADMIN_ROUTES,
  PAYMENT_ROUTES,
} from "./routePaths";

// Loading component
const PageLoader = () => (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
    }}
  >
    <Spin size="large" tip="Loading page..." />
  </div>
);

// Lazy load all pages for code splitting
// Public Pages
const HomePage = lazy(() => import("../features/home/pages/HomePage"));
const AboutPage = lazy(() => import("../features/home/pages/AboutPage"));
const ContactPage = lazy(() => import("../features/home/pages/ContactPage"));
const EventsListPage = lazy(() =>
  import("../features/events/pages/EventsListPage")
);
const EventDetailsPage = lazy(() =>
  import("../features/events/pages/EventDetailsPage")
);
const FAQPage = lazy(() => import("../features/support/pages/FAQPage"));
const SupportPage = lazy(() => import("../features/support/pages/SupportPage"));

// Auth Pages
const LoginPage = lazy(() => import("../features/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("../features/auth/pages/RegisterPage"));
const ForgotPasswordPage = lazy(() =>
  import("../features/auth/pages/ForgotPasswordPage")
);
const ResetPasswordPage = lazy(() =>
  import("../features/auth/pages/ResetPasswordPage")
);
const VerifyEmailPage = lazy(() =>
  import("../features/auth/pages/VerifyEmailPage")
);

// Player Pages
const PlayerDashboard = lazy(() =>
  import("../features/player/pages/PlayerDashboard")
);
const ProfilePage = lazy(() => import("../features/player/pages/ProfilePage"));
const ParticipantsPage = lazy(() =>
  import("../features/player/pages/ParticipantsPage")
);
const BookingsPage = lazy(() =>
  import("../features/player/pages/BookingsPage")
);
const BookEventPage = lazy(() =>
  import("../features/events/pages/BookEventPage")
);
const EnrollmentFormPage = lazy(() =>
  import("../features/enrollments/pages/EnrollmentFormPage")
);

// Organizer Pages
const OrganizerDashboard = lazy(() =>
  import("../features/organizer/pages/OrganizerDashboard")
);
const CreateEventPage = lazy(() =>
  import("../features/organizer/pages/CreateEventPage")
);
const MyEventsPage = lazy(() =>
  import("../features/organizer/pages/MyEventsPage")
);
const EventParticipantsPage = lazy(() =>
  import("../features/organizer/pages/EventParticipantsPage")
);
const EditRequestsPage = lazy(() =>
  import("../features/organizer/pages/EditRequestsPage")
);
const EditEventPage = lazy(() =>
  import("../features/organizer/pages/EditEventPage")
);

// Admin Pages
const AdminDashboard = lazy(() =>
  import("../features/admin/pages/AdminDashboard")
);
const UsersManagement = lazy(() =>
  import("../features/admin/pages/UsersManagement")
);
const EventsManagement = lazy(() =>
  import("../features/admin/pages/EventsManagement")
);
const BookingsManagement = lazy(() =>
  import("../features/admin/pages/BookingsManagement")
);
const EnrollmentsManagement = lazy(() =>
  import("../features/admin/pages/EnrollmentsManagement")
);
const FlashNewsManagement = lazy(() =>
  import("../features/admin/pages/FlashNewsManagement")
);
const EmailTemplatesManagement = lazy(() =>
  import("../features/admin/pages/EmailTemplatesManagement")
);
const EditRequestsManagement = lazy(() =>
  import("../features/admin/pages/EditRequestsManagement")
);
const PermissionsManagement = lazy(() =>
  import("../features/admin/pages/PermissionsManagement")
);
const AuditLogsPage = lazy(() =>
  import("../features/admin/pages/AuditLogsPage")
);
const SystemSettings = lazy(() =>
  import("../features/admin/pages/SystemSettings")
);

// Payment Pages
const CheckoutPage = lazy(() =>
  import("../features/payments/pages/CheckoutPage")
);
const PaymentSuccessPage = lazy(() =>
  import("../features/payments/pages/PaymentSuccessPage")
);
const PaymentFailedPage = lazy(() =>
  import("../features/payments/pages/PaymentFailedPage")
);

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Routes */}
        <Route path={PUBLIC_ROUTES.HOME} element={<HomePage />} />
        <Route path={PUBLIC_ROUTES.ABOUT} element={<AboutPage />} />
        <Route path={PUBLIC_ROUTES.CONTACT} element={<ContactPage />} />
        <Route path={PUBLIC_ROUTES.EVENTS} element={<EventsListPage />} />
        <Route
          path={PUBLIC_ROUTES.EVENT_DETAILS}
          element={<EventDetailsPage />}
        />
        <Route path={PUBLIC_ROUTES.FAQ} element={<FAQPage />} />
        <Route path={PUBLIC_ROUTES.SUPPORT} element={<SupportPage />} />
        <Route path={PUBLIC_ROUTES.ENROLL} element={<EnrollmentFormPage />} />

        {/* Auth Routes */}
        <Route path={AUTH_ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={AUTH_ROUTES.REGISTER} element={<RegisterPage />} />
        <Route
          path={AUTH_ROUTES.FORGOT_PASSWORD}
          element={<ForgotPasswordPage />}
        />
        <Route
          path={AUTH_ROUTES.RESET_PASSWORD}
          element={<ResetPasswordPage />}
        />
        <Route path={AUTH_ROUTES.VERIFY_EMAIL} element={<VerifyEmailPage />} />

        {/* Protected Routes with Layout */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          {/* Player Routes */}
          <Route
            path={PLAYER_ROUTES.DASHBOARD}
            element={
              <RoleRoute allowedRoles={["player"]}>
                <PlayerDashboard />
              </RoleRoute>
            }
          />
          <Route
            path={PLAYER_ROUTES.PROFILE}
            element={
              <RoleRoute allowedRoles={["player", "organizer", "admin"]}>
                <ProfilePage />
              </RoleRoute>
            }
          />
          <Route
            path={PLAYER_ROUTES.PARTICIPANTS}
            element={
              <RoleRoute allowedRoles={["player"]}>
                <ParticipantsPage />
              </RoleRoute>
            }
          />
          <Route
            path={PLAYER_ROUTES.BOOKINGS}
            element={
              <RoleRoute allowedRoles={["player"]}>
                <BookingsPage />
              </RoleRoute>
            }
          />
          <Route
            path={PLAYER_ROUTES.BOOK_EVENT}
            element={
              <RoleRoute allowedRoles={["player"]}>
                <BookEventPage />
              </RoleRoute>
            }
          />
          <Route
            path={PLAYER_ROUTES.ENROLLMENT}
            element={
              <RoleRoute allowedRoles={["player"]}>
                <EnrollmentFormPage />
              </RoleRoute>
            }
          />

          {/* Organizer Routes */}
          <Route
            path={ORGANIZER_ROUTES.DASHBOARD}
            element={
              <RoleRoute allowedRoles={["organizer"]}>
                <OrganizerDashboard />
              </RoleRoute>
            }
          />
          <Route
            path={ORGANIZER_ROUTES.CREATE_EVENT}
            element={
              <RoleRoute allowedRoles={["organizer"]}>
                <CreateEventPage />
              </RoleRoute>
            }
          />
          <Route
            path={ORGANIZER_ROUTES.MY_EVENTS}
            element={
              <RoleRoute allowedRoles={["organizer"]}>
                <MyEventsPage />
              </RoleRoute>
            }
          />
          <Route
            path={ORGANIZER_ROUTES.EVENT_PARTICIPANTS}
            element={
              <RoleRoute allowedRoles={["organizer"]}>
                <EventParticipantsPage />
              </RoleRoute>
            }
          />
          <Route
            path={ORGANIZER_ROUTES.EDIT_EVENT}
            element={
              <RoleRoute allowedRoles={["organizer"]}>
                <EditEventPage />
              </RoleRoute>
            }
          />
          <Route
            path={ORGANIZER_ROUTES.EDIT_REQUESTS}
            element={
              <RoleRoute allowedRoles={["organizer"]}>
                <EditRequestsPage />
              </RoleRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path={ADMIN_ROUTES.DASHBOARD}
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </RoleRoute>
            }
          />
          <Route
            path={ADMIN_ROUTES.USERS}
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <UsersManagement />
              </RoleRoute>
            }
          />
          <Route
            path={ADMIN_ROUTES.EVENTS}
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <EventsManagement />
              </RoleRoute>
            }
          />
          <Route
            path={ADMIN_ROUTES.BOOKINGS}
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <BookingsManagement />
              </RoleRoute>
            }
          />
          <Route
            path={ADMIN_ROUTES.ENROLLMENTS}
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <EnrollmentsManagement />
              </RoleRoute>
            }
          />
          <Route
            path={ADMIN_ROUTES.FLASH_NEWS}
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <FlashNewsManagement />
              </RoleRoute>
            }
          />
          <Route
            path={ADMIN_ROUTES.EMAIL_TEMPLATES}
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <EmailTemplatesManagement />
              </RoleRoute>
            }
          />
          <Route
            path={ADMIN_ROUTES.EDIT_REQUESTS}
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <EditRequestsManagement />
              </RoleRoute>
            }
          />
          <Route
            path={ADMIN_ROUTES.PERMISSIONS}
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <PermissionsManagement />
              </RoleRoute>
            }
          />
          <Route
            path={ADMIN_ROUTES.AUDIT_LOGS}
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <AuditLogsPage />
              </RoleRoute>
            }
          />
          <Route
            path={ADMIN_ROUTES.SETTINGS}
            element={
              <RoleRoute allowedRoles={["admin"]}>
                <SystemSettings />
              </RoleRoute>
            }
          />

          {/* Payment Routes */}
          <Route path={PAYMENT_ROUTES.CHECKOUT} element={<CheckoutPage />} />
          <Route
            path={PAYMENT_ROUTES.SUCCESS}
            element={<PaymentSuccessPage />}
          />
          <Route path={PAYMENT_ROUTES.FAILED} element={<PaymentFailedPage />} />
        </Route>

        {/* 404 Not Found */}
        <Route
          path="*"
          element={<Navigate to={PUBLIC_ROUTES.HOME} replace />}
        />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;

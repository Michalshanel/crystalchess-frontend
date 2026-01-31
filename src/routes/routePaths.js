// src/routes/routePaths.js

// Public Routes
export const PUBLIC_ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",
  EVENTS: "/events",
  EVENT_DETAILS: "/events/:id",
  ENROLL: "/enroll",
  FAQ: "/faq",
  SUPPORT: "/support",
};

// Auth Routes
export const AUTH_ROUTES = {
  LOGIN: "/login",
  REGISTER: "/register",
  REGISTER_PLAYER: "/register/player",
  REGISTER_ORGANIZER: "/register/organizer",
  FORGOT_PASSWORD: "/forgot-password",
  RESET_PASSWORD: "/reset-password/:token",
  VERIFY_EMAIL: "/verify-email/:token",
};

// Player Routes
export const PLAYER_ROUTES = {
  DASHBOARD: "/player/dashboard",
  PROFILE: "/player/profile",
  PARTICIPANTS: "/player/participants",
  BOOKINGS: "/player/bookings",
  BOOKING_DETAILS: "/player/bookings/:id",
  BOOK_EVENT: "/player/book-event/:eventId",
  ENROLLMENT: "/player/enrollment",
};

// Organizer Routes
export const ORGANIZER_ROUTES = {
  DASHBOARD: "/organizer/dashboard",
  CREATE_EVENT: "/organizer/create-event",
  MY_EVENTS: "/organizer/my-events",
  EDIT_EVENT: "/organizer/events/:id/edit",
  EVENT_PARTICIPANTS: "/organizer/events/:id/participants",
  EDIT_REQUESTS: "/organizer/edit-requests",
};

// Admin Routes
export const ADMIN_ROUTES = {
  DASHBOARD: "/admin/dashboard",
  USERS: "/admin/users",
  EVENTS: "/admin/events",
  BOOKINGS: "/admin/bookings",
  ENROLLMENTS: "/admin/enrollments",
  FLASH_NEWS: "/admin/flash-news",
  EMAIL_TEMPLATES: "/admin/email-templates",
  EDIT_REQUESTS: "/admin/edit-requests",
  PERMISSIONS: "/admin/permissions",
  AUDIT_LOGS: "/admin/audit-logs",
  SETTINGS: "/admin/settings",
};

// Payment Routes
export const PAYMENT_ROUTES = {
  CHECKOUT: "/payment/checkout/:bookingId",
  SUCCESS: "/payment/success",
  FAILED: "/payment/failed",
};

// Helper function to generate dynamic routes
export const generatePath = (path, params) => {
  let generatedPath = path;
  Object.keys(params).forEach((key) => {
    generatedPath = generatedPath.replace(`:${key}`, params[key]);
  });
  return generatedPath;
};

// All routes combined for easy access
export const ROUTES = {
  ...PUBLIC_ROUTES,
  ...AUTH_ROUTES,
  ...PLAYER_ROUTES,
  ...ORGANIZER_ROUTES,
  ...ADMIN_ROUTES,
  ...PAYMENT_ROUTES,
};

export default ROUTES;

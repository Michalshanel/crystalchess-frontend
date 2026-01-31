// API Configuration
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1";
export const APP_NAME = import.meta.env.VITE_APP_NAME || "CrystalChess";
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
export const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID;

// User Roles
export const USER_ROLES = {
  PLAYER: "PLAYER",
  ORGANIZER: "ORGANIZER",
  ADMIN: "ADMIN",
};

// User Status
export const USER_STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  SUSPENDED: "suspended",
};

// Event Types
export const EVENT_TYPES = {
  FIDE_RATED: "FIDE_RATED",
  STATE_LEVEL: "STATE_LEVEL",
  DISTRICT_LEVEL: "DISTRICT_LEVEL",
  INTER_SCHOOL_LEVEL: "INTER_SCHOOL_LEVEL",
  COLLEGE_LEVEL: "COLLEGE_LEVEL",
};

export const EVENT_TYPE_LABELS = {
  FIDE_RATED: "FIDE Rated",
  STATE_LEVEL: "State Level",
  DISTRICT_LEVEL: "District Level",
  INTER_SCHOOL_LEVEL: "Inter School Level",
  COLLEGE_LEVEL: "College Level",
};

// Event Status
export const EVENT_STATUS = {
  UPCOMING: "upcoming",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
};

export const EVENT_STATUS_LABELS = {
  upcoming: "Upcoming",
  in_progress: "In Progress",
  completed: "Completed",
  cancelled: "Cancelled",
};

// Booking Status
export const BOOKING_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  CANCELLED: "cancelled",
  COMPLETED: "completed",
};

export const BOOKING_STATUS_LABELS = {
  pending: "Pending",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  completed: "Completed",
};

// Payment Status
export const PAYMENT_STATUS = {
  PENDING: "pending",
  PAID: "paid",
  REFUNDED: "refunded",
  FAILED: "failed",
};

export const PAYMENT_STATUS_LABELS = {
  pending: "Pending",
  paid: "Paid",
  refunded: "Refunded",
  failed: "Failed",
};

// Gender
export const GENDER = {
  MALE: "male",
  FEMALE: "female",
  OTHERS: "others",
};

export const GENDER_LABELS = {
  male: "Male",
  female: "Female",
  others: "Others",
};

// Enrollment Status
export const ENROLLMENT_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
  CANCELLED: "cancelled",
};

export const ENROLLMENT_STATUS_LABELS = {
  pending: "Pending",
  approved: "Approved",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

// Schedule Preferences
export const SCHEDULE_PREFERENCES = {
  MORNING: "morning",
  AFTERNOON: "afternoon",
  EVENING: "evening",
  WEEKEND: "weekend",
};

export const SCHEDULE_LABELS = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
  weekend: "Weekend",
};

// Experience Levels
export const EXPERIENCE_LEVELS = {
  NONE: "none",
  BEGINNER: "beginner",
  INTERMEDIATE: "intermediate",
  ADVANCED: "advanced",
};

export const EXPERIENCE_LABELS = {
  none: "No Experience",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

// Document Types
export const DOCUMENT_TYPES = {
  PASSPORT_PHOTO: "passportPhoto",
  BIRTH_CERTIFICATE: "birthCertificate",
  AADHAR_CARD: "aadharCard",
};

// File Upload Limits
export const FILE_SIZE_LIMITS = {
  IMAGE: 5 * 1024 * 1024, // 5MB
  DOCUMENT: 10 * 1024 * 1024, // 10MB
  PDF: 10 * 1024 * 1024, // 10MB
};

// Allowed File Types
export const ALLOWED_FILE_TYPES = {
  IMAGE: ["image/jpeg", "image/jpg", "image/png"],
  DOCUMENT: ["image/jpeg", "image/jpg", "image/png", "application/pdf"],
  PDF: ["application/pdf"],
};

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

// Date Formats
export const DATE_FORMAT = "YYYY-MM-DD";
export const DATETIME_FORMAT = "YYYY-MM-DD HH:mm:ss";
export const DISPLAY_DATE_FORMAT = "DD MMM, YYYY";
export const DISPLAY_DATETIME_FORMAT = "DD MMM, YYYY hh:mm A";

// Local Storage Keys
export const STORAGE_KEYS = {
  ACCESS_TOKEN: "accessToken",
  REFRESH_TOKEN: "refreshToken",
  USER: "user",
  THEME: "theme",
};

// Payment Gateway
export const PAYMENT_GATEWAY = {
  RAZORPAY: "razorpay",
};

// Platform Fee
export const PLATFORM_FEE_PER_PARTICIPANT = 10; // Rs. 10 per participant for offline events

// Edit Request Status
export const EDIT_REQUEST_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
};

// Audit Entity Types
export const AUDIT_ENTITY_TYPES = {
  USER: "user",
  EVENT: "event",
  BOOKING: "booking",
  PAYMENT: "payment",
  SETTINGS: "settings",
};

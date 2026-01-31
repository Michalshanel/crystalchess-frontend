import { USER_ROLES } from "./constants";

// Permission definitions
export const PERMISSIONS = {
  // User Management
  VIEW_USERS: "view_users",
  CREATE_USER: "create_user",
  EDIT_USER: "edit_user",
  DELETE_USER: "delete_user",
  APPROVE_ORGANIZER: "approve_organizer",

  // Event Management
  VIEW_ALL_EVENTS: "view_all_events",
  CREATE_EVENT: "create_event",
  EDIT_EVENT: "edit_event",
  DELETE_EVENT: "delete_event",
  FEATURE_EVENT: "feature_event",

  // Booking Management
  VIEW_ALL_BOOKINGS: "view_all_bookings",
  CANCEL_BOOKING: "cancel_booking",
  REFUND_BOOKING: "refund_booking",

  // Participant Management
  VIEW_ALL_PARTICIPANTS: "view_all_participants",

  // Enrollment Management
  VIEW_ENROLLMENTS: "view_enrollments",
  APPROVE_ENROLLMENT: "approve_enrollment",

  // Notification Management
  CREATE_FLASH_NEWS: "create_flash_news",
  MANAGE_EMAIL_TEMPLATES: "manage_email_templates",

  // System Management
  VIEW_AUDIT_LOGS: "view_audit_logs",
  MANAGE_PERMISSIONS: "manage_permissions",
  MANAGE_SETTINGS: "manage_settings",
};

// Role-based permissions
export const ROLE_PERMISSIONS = {
  [USER_ROLES.ADMIN]: [
    PERMISSIONS.VIEW_USERS,
    PERMISSIONS.CREATE_USER,
    PERMISSIONS.EDIT_USER,
    PERMISSIONS.DELETE_USER,
    PERMISSIONS.APPROVE_ORGANIZER,
    PERMISSIONS.VIEW_ALL_EVENTS,
    PERMISSIONS.EDIT_EVENT,
    PERMISSIONS.DELETE_EVENT,
    PERMISSIONS.FEATURE_EVENT,
    PERMISSIONS.VIEW_ALL_BOOKINGS,
    PERMISSIONS.CANCEL_BOOKING,
    PERMISSIONS.REFUND_BOOKING,
    PERMISSIONS.VIEW_ALL_PARTICIPANTS,
    PERMISSIONS.VIEW_ENROLLMENTS,
    PERMISSIONS.APPROVE_ENROLLMENT,
    PERMISSIONS.CREATE_FLASH_NEWS,
    PERMISSIONS.MANAGE_EMAIL_TEMPLATES,
    PERMISSIONS.VIEW_AUDIT_LOGS,
    PERMISSIONS.MANAGE_PERMISSIONS,
    PERMISSIONS.MANAGE_SETTINGS,
  ],
  [USER_ROLES.ORGANIZER]: [
    PERMISSIONS.CREATE_EVENT,
    PERMISSIONS.VIEW_ALL_EVENTS,
  ],
  [USER_ROLES.PLAYER]: [],
};

// Check if user has permission
export const hasPermission = (user, permission) => {
  if (!user || !user.userType) return false;

  const userPermissions = ROLE_PERMISSIONS[user.userType] || [];
  return userPermissions.includes(permission);
};

// Check if user has any of the permissions
export const hasAnyPermission = (user, permissions) => {
  if (!user || !permissions || !Array.isArray(permissions)) return false;
  return permissions.some((permission) => hasPermission(user, permission));
};

// Check if user has all permissions
export const hasAllPermissions = (user, permissions) => {
  if (!user || !permissions || !Array.isArray(permissions)) return false;
  return permissions.every((permission) => hasPermission(user, permission));
};

// Check if user has role
export const hasRole = (user, role) => {
  if (!user || !user.userType) return false;
  return user.userType === role;
};

// Check if user is admin
export const isAdmin = (user) => {
  return hasRole(user, USER_ROLES.ADMIN);
};

// Check if user is organizer
export const isOrganizer = (user) => {
  return hasRole(user, USER_ROLES.ORGANIZER);
};

// Check if user is player
export const isPlayer = (user) => {
  return hasRole(user, USER_ROLES.PLAYER);
};

// Check if organizer is approved
export const isOrganizerApproved = (user) => {
  if (!isOrganizer(user)) return false;
  return user.organizerApproved === true;
};

// Check if user can access route
export const canAccessRoute = (user, requiredRole) => {
  if (!user || !requiredRole) return false;

  if (Array.isArray(requiredRole)) {
    return requiredRole.includes(user.userType);
  }

  return user.userType === requiredRole;
};

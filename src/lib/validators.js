import { z } from "zod";

// Auth Validators
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerPlayerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[@$!%*?&#]/,
      "Password must contain at least one special character"
    ),
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone number"),
});

export const registerOrganizerSchema = registerPlayerSchema.extend({
  organizationName: z
    .string()
    .min(2, "Organization name must be at least 2 characters"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[@$!%*?&#]/,
        "Password must contain at least one special character"
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[@$!%*?&#]/,
        "Password must contain at least one special character"
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

// Profile Validators
export const updateProfileSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone number"),
});

// Participant Validators
export const participantSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  gender: z.enum(["male", "female", "others"], {
    errorMap: () => ({ message: "Please select a gender" }),
  }),
  contactNumber: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone number"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  fideId: z.string().optional(),
});

// Event Validators
export const createEventSchema = z.object({
  eventName: z.string().min(5, "Event name must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  eventDates: z.array(z.string()).min(1, "At least one event date is required"),
  eventStartTime: z.string().min(1, "Start time is required"),
  eventEndTime: z.string().optional(),
  location: z.string().min(5, "Location must be at least 5 characters"),
  venueAddress: z
    .string()
    .min(10, "Venue address must be at least 10 characters"),
  googleMapLink: z
    .string()
    .url("Invalid Google Maps link")
    .optional()
    .or(z.literal("")),
  entryFee: z.number().min(0, "Entry fee must be 0 or greater"),
  prize: z.string().optional(),
  maxCapacity: z.number().min(1, "Max capacity must be at least 1"),
  rulesText: z.string().optional(),
  eventType: z.enum([
    "FIDE_RATED",
    "STATE_LEVEL",
    "DISTRICT_LEVEL",
    "INTER_SCHOOL_LEVEL",
    "COLLEGE_LEVEL",
  ]),
  isOnline: z.boolean(),
  categories: z.array(z.number()).min(1, "At least one category is required"),
});

// Booking Validators
export const createBookingSchema = z.object({
  eventId: z.number().min(1, "Event ID is required"),
  participants: z
    .array(
      z.object({
        participantId: z.number().min(1, "Participant ID is required"),
        categoryCode: z.string().min(1, "Category is required"),
      })
    )
    .min(1, "At least one participant is required"),
});

// Enrollment Validators
export const enrollmentSchema = z.object({
  className: z.string().min(2, "Class name must be at least 2 characters"),
  studentName: z.string().min(2, "Student name must be at least 2 characters"),
  studentEmail: z.string().email("Invalid email address"),
  studentPhone: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone number"),
  studentAge: z
    .number()
    .min(5, "Student must be at least 5 years old")
    .max(18, "Student must be under 18"),
  parentName: z
    .string()
    .min(2, "Parent name must be at least 2 characters")
    .optional(),
  parentPhone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid phone number")
    .optional(),
  parentEmail: z.string().email("Invalid email address").optional(),
  preferredSchedule: z.enum(["morning", "afternoon", "evening", "weekend"]),
  preferredDays: z.string().optional(),
  address: z.string().min(10, "Address must be at least 10 characters"),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  pincode: z.string().regex(/^\d{6}$/, "Invalid pincode"),
  previousExperience: z.enum(["none", "beginner", "intermediate", "advanced"]),
  message: z.string().optional(),
});

// Support Validators
export const supportTicketSchema = z.object({
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid phone number")
    .optional(),
});

import { QueryClient } from "@tanstack/react-query";
import { message } from "antd";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
      onError: (error) => {
        const errorMessage =
          error.response?.data?.message ||
          error.message ||
          "Failed to fetch data";
        message.error(errorMessage);
      },
    },
    mutations: {
      retry: 0,
      onError: (error) => {
        const errorMessage =
          error.response?.data?.message || error.message || "Operation failed";
        message.error(errorMessage);
      },
    },
  },
});

// Query keys factory for better organization
export const queryKeys = {
  auth: {
    me: ["auth", "me"],
  },
  users: {
    profile: ["users", "profile"],
    statistics: ["users", "statistics"],
  },
  participants: {
    all: ["participants"],
    detail: (id) => ["participants", id],
    bookings: (id) => ["participants", id, "bookings"],
  },
  events: {
    all: (params) => ["events", params],
    featured: ["events", "featured"],
    detail: (id) => ["events", id],
    myEvents: (params) => ["events", "my", params],
  },
  bookings: {
    all: (params) => ["bookings", params],
    detail: (id) => ["bookings", id],
  },
  payments: {
    detail: (bookingId) => ["payments", "booking", bookingId],
  },
  admin: {
    dashboard: ["admin", "dashboard"],
    users: (params) => ["admin", "users", params],
    events: (params) => ["admin", "events", params],
    bookings: (params) => ["admin", "bookings", params],
    enrollments: (params) => ["admin", "enrollments", params],
    editRequests: (params) => ["admin", "edit-requests", params],
    auditLogs: (params) => ["admin", "audit-logs", params],
    flashNews: ["admin", "flash-news"],
    emailTemplates: ["admin", "email-templates"],
  },
  enrollments: {
    all: (params) => ["enrollments", params],
    detail: (id) => ["enrollments", id],
  },
  notifications: {
    flashNews: ["notifications", "flash-news"],
  },
};

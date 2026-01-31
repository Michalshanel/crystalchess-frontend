import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import customParseFormat from "dayjs/plugin/customParseFormat";
import {
  //   DATE_FORMAT,
  DISPLAY_DATE_FORMAT,
  DISPLAY_DATETIME_FORMAT,
} from "./constants";

dayjs.extend(relativeTime);
dayjs.extend(customParseFormat);

// Date Formatters
export const formatDate = (date, format = DISPLAY_DATE_FORMAT) => {
  if (!date) return "";
  return dayjs(date).format(format);
};

export const formatDateTime = (date, format = DISPLAY_DATETIME_FORMAT) => {
  if (!date) return "";
  return dayjs(date).format(format);
};

export const formatRelativeTime = (date) => {
  if (!date) return "";
  return dayjs(date).fromNow();
};

export const formatDateRange = (startDate, endDate) => {
  if (!startDate) return "";
  if (!endDate) return formatDate(startDate);

  const start = dayjs(startDate);
  const end = dayjs(endDate);

  if (start.isSame(end, "day")) {
    return formatDate(startDate);
  }

  if (start.isSame(end, "month")) {
    return `${start.format("DD")} - ${end.format("DD MMM, YYYY")}`;
  }

  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
};

export const formatTime = (time) => {
  if (!time) return "";
  return dayjs(time, "HH:mm:ss").format("hh:mm A");
};

export const formatTimeRange = (startTime, endTime) => {
  if (!startTime) return "";
  if (!endTime) return formatTime(startTime);
  return `${formatTime(startTime)} - ${formatTime(endTime)}`;
};

// Currency Formatters
export const formatCurrency = (amount, showSymbol = true) => {
  if (amount === null || amount === undefined) return "";

  const formatted = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);

  return showSymbol ? `₹${formatted}` : formatted;
};

export const formatCompactCurrency = (amount) => {
  if (amount === null || amount === undefined) return "";

  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)}Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)}L`;
  }
  if (amount >= 1000) {
    return `₹${(amount / 1000).toFixed(2)}K`;
  }
  return formatCurrency(amount);
};

// Number Formatters
export const formatNumber = (number, decimals = 0) => {
  if (number === null || number === undefined) return "";
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(number);
};

export const formatPercentage = (value, decimals = 1) => {
  if (value === null || value === undefined) return "";
  return `${formatNumber(value, decimals)}%`;
};

// Phone Formatters
export const formatPhone = (phone) => {
  if (!phone) return "";
  const cleaned = phone.toString().replace(/\D/g, "");
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  return phone;
};

export const formatPhoneWithCode = (phone) => {
  if (!phone) return "";
  return `+91 ${formatPhone(phone)}`;
};

// Text Formatters
export const formatName = (name) => {
  if (!name) return "";
  return name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

export const formatBookingReference = (ref) => {
  if (!ref) return "";
  return ref.toUpperCase();
};

// Address Formatter
export const formatAddress = (address) => {
  if (!address) return "";
  const parts = [];
  if (address.address) parts.push(address.address);
  if (address.city) parts.push(address.city);
  if (address.state) parts.push(address.state);
  if (address.pincode) parts.push(address.pincode);
  return parts.join(", ");
};

// File Size Formatter
export const formatFileSize = (bytes, decimals = 2) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + " " + sizes[i];
};

// Status Badge Formatter
export const getStatusColor = (status) => {
  const statusColors = {
    // Booking Status
    pending: "orange",
    confirmed: "green",
    cancelled: "red",
    completed: "blue",

    // Payment Status
    paid: "green",
    refunded: "purple",
    failed: "red",

    // Event Status
    upcoming: "blue",
    in_progress: "orange",

    // User Status
    active: "green",
    inactive: "gray",
    suspended: "red",

    // Enrollment Status
    approved: "green",
    rejected: "red",
  };

  return statusColors[status] || "default";
};

// Event Type Badge Color
export const getEventTypeColor = (type) => {
  const colors = {
    FIDE_RATED: "gold",
    STATE_LEVEL: "blue",
    DISTRICT_LEVEL: "green",
    INTER_SCHOOL_LEVEL: "purple",
    COLLEGE_LEVEL: "cyan",
  };
  return colors[type] || "default";
};

// Parse event dates from JSON
export const parseEventDates = (datesJson) => {
  try {
    if (typeof datesJson === "string") {
      return JSON.parse(datesJson);
    }
    return datesJson;
  } catch {
    return [];
  }
};

// Format event dates display
export const formatEventDates = (datesJson) => {
  const dates = parseEventDates(datesJson);
  if (!dates || dates.length === 0) return "";

  if (dates.length === 1) {
    return formatDate(dates[0]);
  }

  return formatDateRange(dates[0], dates[dates.length - 1]);
};

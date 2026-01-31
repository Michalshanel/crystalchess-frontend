// src/features/organizer/hooks/useOrganizerEvents.js
import { useQuery } from "@tanstack/react-query";
import eventService from "../../../api/services/event.service";

const useOrganizerEvents = (filters = {}) => {
  // Clean filters - remove empty strings and map field names
  const cleanFilters = {};
  if (filters.search && filters.search.trim()) {
    cleanFilters.search = filters.search.trim();
  }
  if (filters.status && filters.status.trim()) {
    // Backend expects eventStatus, not status
    cleanFilters.eventStatus = filters.status.toUpperCase();
  }
  if (filters.limit) {
    cleanFilters.limit = filters.limit;
  }

  // Fetch events
  const { data: eventsData, isLoading: loadingEvents } = useQuery({
    queryKey: ["organizer-events", cleanFilters],
    queryFn: () => eventService.getMyEvents(cleanFilters),
  });

  // Fetch organizer statistics (revenue from confirmed bookings)
  const { data: statsData, isLoading: loadingStats } = useQuery({
    queryKey: ["organizer-stats"],
    queryFn: () => eventService.getOrganizerStats(),
  });

  // Handle different response structures for events
  let events = [];
  if (Array.isArray(eventsData)) {
    events = eventsData;
  } else if (eventsData?.data && Array.isArray(eventsData.data)) {
    events = eventsData.data;
  } else if (eventsData?.events && Array.isArray(eventsData.events)) {
    events = eventsData.events;
  }

  // Stats from backend (calculated from confirmed bookings only)
  const stats = {
    totalEvents: statsData?.totalEvents || 0,
    activeEvents: statsData?.activeEvents || 0,
    totalParticipants: statsData?.totalConfirmedBookings || 0,
    totalRevenue: statsData?.totalRevenue || 0,
  };

  return {
    events,
    stats,
    pagination: eventsData?.pagination || {},
    isLoading: loadingEvents || loadingStats,
  };
};

export default useOrganizerEvents;

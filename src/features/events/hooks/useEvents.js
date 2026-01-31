// src/features/events/hooks/useEvents.js
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import eventService from "../../../api/services/event.service";

const useEvents = (filters = {}) => {
  return useQuery({
    queryKey: ["events", filters],
    queryFn: () => eventService.getEvents(filters),
    placeholderData: keepPreviousData,
    staleTime: 30000, // 30 seconds
  });
};

export default useEvents;

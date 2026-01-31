// src/features/events/hooks/useEventDetails.js
import { useQuery } from "@tanstack/react-query";
import eventService from "../../../api/services/event.service";

const useEventDetails = (eventId) => {
  return useQuery({
    queryKey: ["event", eventId],
    queryFn: () => eventService.getEventById(eventId),
    enabled: !!eventId,
    select: (response) => {
      // Backend returns { success, message, data } where data is the event
      // Axios interceptor returns response.data, so response here is { success, message, data }
      return response?.data || response;
    },
  });
};

export default useEventDetails;

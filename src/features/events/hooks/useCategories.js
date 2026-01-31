// src/features/events/hooks/useCategories.js
import { useQuery } from "@tanstack/react-query";
import eventService from "../../../api/services/event.service";

const useCategories = () => {
  return useQuery({
    queryKey: ["eventCategories"],
    queryFn: async () => {
      const response = await eventService.getEventCategories();
      return response.data || [];
    },
    staleTime: 5 * 60 * 1000, // 5 minutes - categories don't change often
  });
};

export default useCategories;

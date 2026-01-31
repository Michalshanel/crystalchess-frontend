// src/features/organizer/hooks/useEditRequests.js
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import eventService from "../../../api/services/event.service";

const useEditRequests = () => {
  const queryClient = useQueryClient();

  const { data: requests = [], isLoading } = useQuery({
    queryKey: ["edit-requests"],
    queryFn: () => eventService.getEditRequests(),
    select: (response) => {
      // Response is already unwrapped by axios interceptor
      // Backend returns array directly from getOrganizerEditRequests
      if (Array.isArray(response)) return response;
      if (response?.data && Array.isArray(response.data)) return response.data;
      return [];
    },
  });

  const submitEditRequest = useMutation({
    mutationFn: ({ eventId, data }) =>
      eventService.submitEditRequest(eventId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["edit-requests"] });
      message.success("Edit request submitted successfully!");
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to submit edit request"
      );
    },
  });

  return {
    requests,
    isLoading,
    submitEditRequest,
  };
};

export default useEditRequests;

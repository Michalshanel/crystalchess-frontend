// src/features/admin/hooks/useAdminEvents.js
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { message } from "antd";
import adminService from "@/api/services/admin.service";
import { queryKeys } from "@/api/queryClient";

const useAdminEvents = (filters = {}) => {
  const queryClient = useQueryClient();

  // Fetch events
  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: queryKeys.admin.events(filters),
    queryFn: () => adminService.getAdminEvents(filters),
    staleTime: 1 * 60 * 1000, // 1 minute
    placeholderData: keepPreviousData,
  });

  // Set featured mutation
  const setFeaturedMutation = useMutation({
    mutationFn: ({ eventId, isFeatured }) =>
      adminService.setFeaturedEvent(eventId, { isFeatured }),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.events({}) });
      queryClient.invalidateQueries({ queryKey: queryKeys.events.featured });
      const action = variables.isFeatured ? "added to" : "removed from";
      message.success(`Event ${action} featured successfully`);
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to update featured status",
      );
    },
  });

  // Delete event mutation
  const deleteEventMutation = useMutation({
    mutationFn: adminService.deleteEvent,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.events({}) });
      queryClient.invalidateQueries({ queryKey: queryKeys.events.all({}) });
      message.success("Event deleted successfully");
    },
    onError: (error) => {
      message.error(error.response?.data?.message || "Failed to delete event");
    },
  });

  // Extract data from response
  const events = data?.data || [];
  // console.log(events, "useAdminEvents events");
  const pagination = data?.pagination || {
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  };

  // Helper functions
  const setFeatured = (eventId, isFeatured = true) => {
    return setFeaturedMutation.mutate({ eventId, isFeatured });
  };

  const deleteEvent = (eventId) => {
    return deleteEventMutation.mutate(eventId);
  };

  // Computed values
  const featuredEvents = events.filter((event) => event.isFeatured);
  const upcomingEvents = events.filter(
    (event) => event.eventStatus === "upcoming",
  );

  return {
    // Data
    events,
    pagination,
    data,
    featuredEvents,
    upcomingEvents,

    // Loading states
    isLoading,
    isError,
    error,
    isFetching,

    // Mutation states
    isSettingFeatured: setFeaturedMutation.isPending,
    isDeleting: deleteEventMutation.isPending,

    // Actions
    refetch,
    setFeatured,
    deleteEvent,
  };
};

export default useAdminEvents;

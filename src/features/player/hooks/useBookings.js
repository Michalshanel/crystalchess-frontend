// src/features/player/hooks/useBookings.js
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import bookingService from "../../../api/services/booking.service";

const useBookings = (filters = {}) => {
  const queryClient = useQueryClient();

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["bookings", filters],
    queryFn: () => bookingService.getBookings(filters),
    refetchOnMount: true,
    staleTime: 0,
  });

  const cancelBooking = useMutation({
    mutationFn: ({ id, reason }) => bookingService.cancelBooking(id, reason),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      message.success("Booking cancelled successfully!");
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to cancel booking"
      );
    },
  });

  // Ensure we always return an array
  const bookings = Array.isArray(data) ? data : [];

  return {
    bookings,
    isLoading: isLoading || isFetching,
    cancelBooking,
  };
};

export default useBookings;

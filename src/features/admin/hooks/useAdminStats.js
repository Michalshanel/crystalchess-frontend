// src/features/admin/hooks/useAdminStats.js
import { useQuery } from "@tanstack/react-query";
import adminService from "@/api/services/admin.service";
import { queryKeys } from "@/api/queryClient";

const useAdminStats = () => {
  const { data, isLoading, isError, error, refetch, isRefetching } = useQuery({
    queryKey: queryKeys.admin.dashboard,
    queryFn: adminService.getDashboardStats,
    staleTime: 2 * 60 * 1000, // 2 minutes
    cacheTime: 5 * 60 * 1000, // 5 minutes
    retry: 2,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
  });

  // Extract stats from response - backend returns nested structure
  const stats = data || null;

  // Computed values - matching backend response structure
  const totalRevenue = parseFloat(stats?.revenue?.total || 0);
  const platformFees = parseFloat(stats?.revenue?.platformFees || 0);
  const totalUsers = stats?.users?.total || 0;
  const totalEvents = stats?.events?.total || 0;
  const totalBookings = stats?.bookings?.total || 0;
  const totalParticipants = stats?.participants?.total || 0;

  // Pending actions
  const pendingOrganizers = stats?.users?.pendingOrganizers || stats?.pendingActions?.organizerApprovals || 0;
  const pendingEditRequests = stats?.pendingActions?.editRequests || 0;

  // User breakdown
  const userStats = {
    total: stats?.users?.total || 0,
    players: stats?.users?.players || 0,
    organizers: stats?.users?.organizers || 0,
    pendingOrganizers: stats?.users?.pendingOrganizers || 0,
    recentUsers: stats?.users?.recentUsers || 0,
  };

  // Event breakdown
  const eventStats = {
    total: stats?.events?.total || 0,
    upcoming: stats?.events?.upcoming || 0,
    completed: stats?.events?.completed || 0,
    featured: stats?.events?.featured || 0,
  };

  // Booking breakdown
  const bookingStats = {
    total: stats?.bookings?.total || 0, // This is confirmed bookings
    confirmed: stats?.bookings?.confirmed || 0,
    pending: stats?.bookings?.pending || 0,
    all: stats?.bookings?.all || 0,
    recent: stats?.bookings?.recent || 0,
  };

  // Revenue breakdown
  const revenueStats = {
    total: totalRevenue,
    platformFees: platformFees,
  };

  // Has pending actions
  const hasPendingActions = pendingOrganizers > 0 || pendingEditRequests > 0;

  return {
    // Raw data
    stats,
    data,

    // Loading states
    isLoading,
    isError,
    error,
    isRefetching,

    // Actions
    refetch,

    // Computed stats
    totalRevenue,
    platformFees,
    totalUsers,
    totalEvents,
    totalBookings,
    totalParticipants,
    pendingOrganizers,
    pendingEditRequests,

    // Breakdown stats
    userStats,
    eventStats,
    bookingStats,
    revenueStats,

    // Flags
    hasPendingActions,
  };
};

export default useAdminStats;

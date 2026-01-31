// src/features/admin/hooks/useUsers.js
import { useQuery, useMutation, useQueryClient, keepPreviousData } from "@tanstack/react-query";
import { message } from "antd";
import adminService from "../../../api/services/admin.service";
import { queryKeys } from "@/api/queryClient";

const useUsers = (filters = {}) => {
  const queryClient = useQueryClient();

  // Clean filters - remove empty strings and undefined values
  const cleanFilters = Object.entries(filters).reduce((acc, [key, value]) => {
    if (value !== "" && value !== undefined && value !== null) {
      acc[key] = value;
    }
    return acc;
  }, {});

  // Fetch users
  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: queryKeys.admin.users(cleanFilters),
    queryFn: () => adminService.getUsers(cleanFilters),
    staleTime: 1 * 60 * 1000, // 1 minute
    placeholderData: keepPreviousData, // For smooth pagination
  });

  // Create user mutation
  const createUserMutation = useMutation({
    mutationFn: adminService.createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.users({}) });
      message.success("User created successfully");
    },
    onError: (error) => {
      message.error(error.response?.data?.message || "Failed to create user");
    },
  });

  // Update user status mutation
  const updateStatusMutation = useMutation({
    mutationFn: ({ userId, userStatus }) =>
      adminService.updateUserStatus(userId, userStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.users({}) });
      message.success("User status updated successfully");
    },
    onError: (error) => {
      message.error(error.response?.data?.message || "Failed to update status");
    },
  });

  // Approve organizer mutation
  const approveOrganizerMutation = useMutation({
    mutationFn: ({ userId, approved, rejectionReason }) =>
      adminService.approveOrganizer(userId, { approved, rejectionReason }),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.users({}) });
      const action = variables.approved ? "approved" : "rejected";
      message.success(`Organizer ${action} successfully`);
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to process request",
      );
    },
  });

  // Delete user mutation
  const deleteUserMutation = useMutation({
    mutationFn: adminService.deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.users({}) });
      message.success("User deleted successfully");
    },
    onError: (error) => {
      message.error(error.response?.data?.message || "Failed to delete user");
    },
  });

  // Extract data from response - FIX: API returns data directly in data array
  const users = data || [];
  const pagination = data?.pagination || {
    total: data?.pagination?.totalItems || 0,
    page: data?.pagination?.currentPage || 1,
    limit: data?.pagination?.perPage || 10,
    totalPages: data?.pagination?.totalPages || 0,
  };
  // console.log(users, "useUsers users");
  // Helper functions
  const createUser = (userData) => {
    return createUserMutation.mutate(userData);
  };

  // Update user details mutation
  const updateUserMutation = useMutation({
    mutationFn: ({ userId, data }) => adminService.updateUser(userId, data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.admin.users({}) });
      message.success("User updated successfully");
    },

    onError: (error) => {
      message.error(error.response?.data?.message || "Failed to update user");
    },
  });

  const updateUser = (userId, data) => {
    return updateUserMutation.mutate({ userId, data });
  };

  const updateUserStatus = (userId, userStatus) => {
    return updateStatusMutation.mutate({ userId, userStatus });
  };

  const approveOrganizer = (userId, approved = true, rejectionReason = "") => {
    return approveOrganizerMutation.mutate({
      userId,
      approved,
      rejectionReason,
    });
  };

  const deleteUser = (userId) => {
    return deleteUserMutation.mutate(userId);
  };

  return {
    // Data
    users,
    pagination,
    data,

    // Loading states
    isLoading,
    isError,
    error,
    isFetching,

    // Mutation states
    isCreating: createUserMutation.isPending,
    isUpdatingStatus: updateStatusMutation.isPending,
    isApprovingOrganizer: approveOrganizerMutation.isPending,
    isDeleting: deleteUserMutation.isPending,

    // Actions
    refetch,
    createUser,
    updateUser,
    updateUserStatus,
    approveOrganizer,
    deleteUser,
  };
};

export default useUsers;

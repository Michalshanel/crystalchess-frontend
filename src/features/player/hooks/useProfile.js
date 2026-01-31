// src/features/player/hooks/useProfile.js
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import userService from "../../../api/services/user.service";
import useAuthStore from "../../../store/authStore";

const useProfile = () => {
  const queryClient = useQueryClient();
  const { user, setUser } = useAuthStore();

  const { data: profile, isLoading } = useQuery({
    queryKey: ["user-profile"],
    queryFn: userService.getProfile,
    initialData: user,
    select: (response) => response.data?.user || response,
  });

  const updateProfile = useMutation({
    mutationFn: userService.updateProfile,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      setUser(response.data.user);
      message.success("Profile updated successfully!");
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to update profile",
      );
    },
  });

  const uploadProfilePicture = useMutation({
    mutationFn: userService.uploadProfilePicture,
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });
      setUser(response.data.user);
      message.success("Profile picture updated successfully!");
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to upload profile picture",
      );
    },
  });

  return {
    profile,
    isLoading,
    updateProfile,
    uploadProfilePicture,
  };
};

export default useProfile;

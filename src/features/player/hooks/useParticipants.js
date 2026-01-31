// src/features/player/hooks/useParticipants.js
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import participantService from "../../../api/services/participant.service";

const useParticipants = () => {
  const queryClient = useQueryClient();

  const { data: participantsData, isLoading } = useQuery({
    queryKey: ["participants"],
    queryFn: () => participantService.getParticipants(),
  });

  const createParticipant = useMutation({
    mutationFn: participantService.createParticipant,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["participants"] });
      message.success("Participant added successfully!");
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to add participant"
      );
    },
  });

  const updateParticipant = useMutation({
    mutationFn: ({ id, data }) =>
      participantService.updateParticipant(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["participants"] });
      message.success("Participant updated successfully!");
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to update participant"
      );
    },
  });

  const deleteParticipant = useMutation({
    mutationFn: participantService.deleteParticipant,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["participants"] });
      message.success("Participant deleted successfully!");
    },
    onError: (error) => {
      message.error(
        error.response?.data?.message || "Failed to delete participant"
      );
    },
  });

  return {
    participants: participantsData || [],
    isLoading,
    createParticipant,
    updateParticipant,
    deleteParticipant,
  };
};

export default useParticipants;

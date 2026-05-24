
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { fetchGymMembers, createGymMember, updateGymMember, deleteGymMember } from '@/api/gymMembersApi';
import type { CreateMemberData, GymMember } from '@/types/gymMember';

export const useGymMembers = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const membersQuery = useQuery({
    queryKey: ['gym-members'],
    queryFn: fetchGymMembers,
    staleTime: 30000,
  });

  const createMember = useMutation({
    mutationFn: createGymMember,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gym-members'] });
      toast({
        title: "Success",
        description: "Member created successfully",
      });
    },
    onError: (error: any) => {
      console.error('Error creating member:', error);
      toast({
        title: "Error", 
        description: error?.message || "Failed to create member",
        variant: "destructive",
      });
    },
  });

  const updateMember = useMutation({
    mutationFn: updateGymMember,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gym-members'] });
      toast({
        title: "Success",
        description: "Member updated successfully",
      });
    },
    onError: (error: any) => {
      console.error('Error updating member:', error);
      toast({
        title: "Error",
        description: error?.message || "Failed to update member",
        variant: "destructive",
      });
    },
  });

  const deleteMember = useMutation({
    mutationFn: deleteGymMember,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gym-members'] });
      toast({
        title: "Success",
        description: "Member deleted successfully",
      });
    },
    onError: (error: any) => {
      console.error('Error deleting member:', error);
      toast({
        title: "Error",
        description: error?.message || "Failed to delete member",
        variant: "destructive",
      });
    },
  });

  return {
    members: membersQuery.data || [],
    isLoading: membersQuery.isLoading,
    error: membersQuery.error,
    createMember,
    updateMember,
    deleteMember,
    refetch: membersQuery.refetch,
  };
};

export type { GymMember, CreateMemberData };

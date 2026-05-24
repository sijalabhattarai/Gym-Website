
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { fetchTrainers, createTrainer as createTrainerApi, updateTrainer as updateTrainerApi, deleteTrainer as deleteTrainerApi } from '@/api/trainersApi';

export interface Trainer {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  bio: string | null;
  specialization: string[];
  image_url: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateTrainerData {
  name: string;
  email: string;
  phone?: string;
  bio?: string;
  specialization: string[];
  image_url?: string;
}

export const useTrainers = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const trainersQuery = useQuery({
    queryKey: ['trainers'],
    queryFn: fetchTrainers,
    staleTime: 30000,
  });

  const createTrainer = useMutation({
    mutationFn: createTrainerApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trainers'] });
      toast({
        title: "Success",
        description: "Trainer created successfully!",
      });
    },
    onError: (error: any) => {
      console.error('Error creating trainer:', error);
      toast({
        title: "Error",
        description: error?.message || "Failed to create trainer. Please try again.",
        variant: "destructive",
      });
    },
  });

  const updateTrainer = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateTrainerData> }) => 
      updateTrainerApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trainers'] });
      toast({
        title: "Success",
        description: "Trainer updated successfully!",
      });
    },
    onError: (error: any) => {
      console.error('Error updating trainer:', error);
      toast({
        title: "Error",
        description: error?.message || "Failed to update trainer. Please try again.",
        variant: "destructive",
      });
    },
  });

  const deleteTrainer = useMutation({
    mutationFn: deleteTrainerApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['trainers'] });
      toast({
        title: "Success",
        description: "Trainer deleted successfully!",
      });
    },
    onError: (error: any) => {
      console.error('Error deleting trainer:', error);
      toast({
        title: "Error",
        description: error?.message || "Failed to delete trainer. Please try again.",
        variant: "destructive",
      });
    },
  });

  return {
    trainers: trainersQuery.data || [],
    isLoading: trainersQuery.isLoading,
    createTrainer: createTrainer.mutateAsync,
    updateTrainer: (id: string, data: Partial<CreateTrainerData>) => 
      updateTrainer.mutateAsync({ id, data }),
    deleteTrainer: deleteTrainer.mutateAsync,
  };
};


import { supabase } from '@/integrations/supabase/client';
import type { Trainer, CreateTrainerData } from '@/hooks/useTrainers';

export const fetchTrainers = async (): Promise<Trainer[]> => {
  try {
    console.log('Fetching trainers from database...');
    
    const { data, error } = await supabase
      .from('trainers')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching trainers:', error);
      return [];
    }
    
    console.log('Fetched trainers:', data);
    return data || [];
  } catch (error) {
    console.error('Failed to fetch trainers:', error);
    return [];
  }
};

export const createTrainer = async (trainerData: CreateTrainerData): Promise<Trainer> => {
  try {
    console.log('Creating trainer:', trainerData);
    
    // Validate required fields
    if (!trainerData.name || !trainerData.email) {
      throw new Error('Name and email are required fields');
    }

    // Check if email already exists
    const { data: existingTrainer, error: checkError } = await supabase
      .from('trainers')
      .select('id')
      .eq('email', trainerData.email.trim().toLowerCase())
      .eq('is_active', true)
      .maybeSingle();

    if (checkError) {
      console.error('Error checking existing trainer:', checkError);
      throw new Error('Failed to validate trainer data');
    }

    if (existingTrainer) {
      throw new Error('A trainer with this email already exists');
    }
    
    const { data, error } = await supabase
      .from('trainers')
      .insert([{
        name: trainerData.name.trim(),
        email: trainerData.email.trim().toLowerCase(),
        phone: trainerData.phone?.trim() || null,
        bio: trainerData.bio?.trim() || null,
        specialization: trainerData.specialization || [],
        image_url: trainerData.image_url?.trim() || null,
        is_active: true,
      }])
      .select()
      .single();
    
    if (error) {
      console.error('Error creating trainer:', error);
      if (error.code === '23505') {
        throw new Error('A trainer with this email already exists');
      }
      throw new Error(`Failed to create trainer: ${error.message}`);
    }
    
    console.log('Created trainer:', data);
    return data;
  } catch (error) {
    console.error('Failed to create trainer:', error);
    throw error;
  }
};

export const updateTrainer = async (id: string, updateData: Partial<CreateTrainerData>): Promise<Trainer> => {
  try {
    console.log('Updating trainer:', id, updateData);
    
    // Validate required fields if provided
    if (updateData.name !== undefined && !updateData.name) {
      throw new Error('Name cannot be empty');
    }
    if (updateData.email !== undefined && !updateData.email) {
      throw new Error('Email cannot be empty');
    }

    // Check if email already exists (for other trainers)
    if (updateData.email) {
      const { data: existingTrainer, error: checkError } = await supabase
        .from('trainers')
        .select('id')
        .eq('email', updateData.email.trim().toLowerCase())
        .eq('is_active', true)
        .neq('id', id)
        .maybeSingle();

      if (checkError) {
        console.error('Error checking existing trainer:', checkError);
        throw new Error('Failed to validate trainer data');
      }

      if (existingTrainer) {
        throw new Error('A trainer with this email already exists');
      }
    }

    const updatePayload: any = {};
    if (updateData.name !== undefined) updatePayload.name = updateData.name.trim();
    if (updateData.email !== undefined) updatePayload.email = updateData.email.trim().toLowerCase();
    if (updateData.phone !== undefined) updatePayload.phone = updateData.phone?.trim() || null;
    if (updateData.bio !== undefined) updatePayload.bio = updateData.bio?.trim() || null;
    if (updateData.specialization !== undefined) updatePayload.specialization = updateData.specialization;
    if (updateData.image_url !== undefined) updatePayload.image_url = updateData.image_url?.trim() || null;

    const { data, error } = await supabase
      .from('trainers')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .single();
    
    if (error) {
      console.error('Error updating trainer:', error);
      if (error.code === '23505') {
        throw new Error('A trainer with this email already exists');
      }
      throw new Error(`Failed to update trainer: ${error.message}`);
    }
    
    console.log('Updated trainer:', data);
    return data;
  } catch (error) {
    console.error('Failed to update trainer:', error);
    throw error;
  }
};

export const deleteTrainer = async (id: string): Promise<void> => {
  try {
    console.log('Deleting trainer:', id);
    
    const { error } = await supabase
      .from('trainers')
      .update({ is_active: false })
      .eq('id', id);
    
    if (error) {
      console.error('Error deleting trainer:', error);
      throw new Error(`Failed to delete trainer: ${error.message}`);
    }
    
    console.log('Trainer deleted successfully');
  } catch (error) {
    console.error('Failed to delete trainer:', error);
    throw error;
  }
};

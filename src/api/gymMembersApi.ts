import { supabase } from '@/integrations/supabase/client';
import type { GymMember, CreateMemberData } from '@/types/gymMember';

export const fetchGymMembers = async (): Promise<GymMember[]> => {
  try {
    console.log('Fetching gym members...');
    const { data, error } = await supabase
      .from('gym_members')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) {
      console.error('Error fetching gym members:', error);
      throw error;
    }
    
    console.log('Successfully fetched gym members:', data);
    return data as GymMember[];
  } catch (error) {
    console.error('Failed to fetch gym members:', error);
    throw error;
  }
};

export const createGymMember = async (memberData: CreateMemberData) => {
  console.log('Creating member with data:', memberData);
  
  try {
    // Validate required fields
    if (!memberData.email || !memberData.full_name) {
      throw new Error('Email and full name are required');
    }

    // Generate a unique user_id for the new member
    const newUserId = crypto.randomUUID();
    
    // Prepare the insert data according to the database schema
    const insertData = {
      user_id: newUserId,
      email: memberData.email.trim(),
      full_name: memberData.full_name.trim(),
      phone: memberData.phone?.trim() || null,
      role: memberData.role,
      membership_plan: memberData.membership_plan,
      membership_status: memberData.membership_status,
      membership_start_date: memberData.membership_start_date,
      membership_end_date: memberData.membership_end_date || null
    };

    console.log('Inserting data:', insertData);

    const { data, error } = await supabase
      .from('gym_members')
      .insert(insertData)
      .select()
      .single();

    if (error) {
      console.error('Member creation error:', error);
      
      // Provide more specific error messages
      if (error.code === '23505') {
        throw new Error('A member with this email already exists');
      } else if (error.code === '42501') {
        throw new Error('You do not have permission to create members. Please ensure you are logged in as an admin.');
      } else {
        throw new Error(error.message || 'Failed to create member');
      }
    }

    console.log('Member created successfully:', data);
    return data;
  } catch (error: any) {
    console.error('Failed to create member:', error);
    throw error;
  }
};

export const updateGymMember = async ({ id, ...updateData }: Partial<GymMember> & { id: string }) => {
  console.log('Updating member:', id, updateData);
  
  try {
    // Remove fields that shouldn't be updated
    const { user_id, created_at, updated_at, ...cleanUpdateData } = updateData;

    console.log('Clean update data:', cleanUpdateData);

    const { data, error } = await supabase
      .from('gym_members')
      .update(cleanUpdateData)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.error('Update error:', error);
      throw error;
    }

    console.log('Member updated successfully:', data);
    return data;
  } catch (error) {
    console.error('Failed to update member:', error);
    throw error;
  }
};

export const deleteGymMember = async (id: string) => {
  console.log('Deleting member:', id);
  
  try {
    const { error } = await supabase
      .from('gym_members')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Delete error:', error);
      throw error;
    }

    console.log('Member deleted successfully');
  } catch (error) {
    console.error('Failed to delete member:', error);
    throw error;
  }
};

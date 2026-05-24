
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export const useUserProfile = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['userProfile', user?.id],
    queryFn: async () => {
      if (!user?.id) {
        console.log('No user ID available');
        return null;
      }

      console.log('Fetching user profile for:', user.id);

      try {
        // Always try to fetch from gym_members first to get the real data
        const { data, error } = await supabase
          .from('gym_members')
          .select('*')
          .eq('user_id', user.id)
          .maybeSingle();

        if (error) {
          console.error('Error fetching user profile:', error);
          
          // Only fall back to default if there's a real error, not if no data exists
          if (error.code !== 'PGRST116') { // PGRST116 is "no rows returned"
            throw error;
          }
        }

        // If we have data from the database, use it
        if (data) {
          console.log('Successfully fetched user profile data:', data);
          return data;
        }

        // If no profile exists in gym_members, create a default one based on user info
        console.log('No profile found in gym_members, creating default');
        const isAdmin = user.email === 'admin@fitzone.com';
        
        const defaultProfile = {
          id: user.id,
          user_id: user.id,
          email: user.email || '',
          full_name: isAdmin ? 'Admin User' : (user.email?.split('@')[0] || 'Member'),
          role: isAdmin ? 'admin' : 'member',
          membership_status: 'inactive',
          phone: null,
          membership_plan: null,
          membership_start_date: null,
          membership_end_date: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };

        return defaultProfile;
      } catch (error) {
        console.error('User profile error:', error);
        // For any unexpected error, return a basic profile
        return {
          id: user.id,
          user_id: user.id,
          email: user.email || '',
          full_name: user.email?.split('@')[0] || 'Member',
          role: 'member',
          membership_status: 'inactive',
          phone: null,
          membership_plan: null,
          membership_start_date: null,
          membership_end_date: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
      }
    },
    enabled: !!user?.id,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    retry: 1,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  // Function to invalidate and refetch user profile
  const refreshProfile = () => {
    queryClient.invalidateQueries({ queryKey: ['userProfile', user?.id] });
  };

  return {
    ...query,
    refreshProfile
  };
};

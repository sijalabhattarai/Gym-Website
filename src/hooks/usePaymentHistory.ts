
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export interface PaymentRecord {
  id: string;
  member_id: string;
  amount: number;
  currency: string;
  description: string | null;
  payment_method: string | null;
  status: 'pending' | 'completed' | 'failed' | 'cancelled';
  payment_date: string;
  transaction_id: string | null;
  created_at: string;
  updated_at: string;
}

export const usePaymentHistory = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['payment-history', user?.id],
    queryFn: async () => {
      if (!user?.id) {
        console.log('No user ID available for payment history');
        return [];
      }

      // First find the member record ID for this user
      const { data: member, error: memberError } = await supabase
        .from('gym_members')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (memberError) {
        console.error('Error fetching member id for payments:', memberError);
        throw memberError;
      }

      if (!member?.id) {
        console.log('No gym_members record for user, returning empty payments');
        return [];
      }

      const { data, error } = await supabase
        .from('payments')
        .select('*')
        .eq('member_id', member.id)
        .order('payment_date', { ascending: false });

      if (error) {
        console.error('Error fetching payment history:', error);
        throw error;
      }

      console.log('Successfully fetched payment history:', data);
      return data as PaymentRecord[];
    },
    enabled: !!user?.id,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

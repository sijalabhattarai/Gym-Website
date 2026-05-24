
export interface GymMember {
  id: string;
  user_id: string;
  email: string;
  full_name: string;
  phone: string | null;
  role: 'admin' | 'member';
  membership_plan: 'basic' | 'premium' | 'family' | null;
  membership_status: 'active' | 'inactive' | 'expired';
  membership_start_date: string | null;
  membership_end_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateMemberData {
  email: string;
  full_name: string;
  phone?: string;
  role: 'admin' | 'member';
  membership_plan: 'basic' | 'premium' | 'family';
  membership_status: 'active' | 'inactive' | 'expired';
  membership_start_date: string;
  membership_end_date?: string;
}

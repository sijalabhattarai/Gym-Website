
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';
import type { GymMember } from '@/types/gymMember';

interface ExpiringMembersAlertProps {
  members: GymMember[];
}

export const ExpiringMembersAlert = ({ members }: ExpiringMembersAlertProps) => {
  const getExpiringMembers = () => {
    const today = new Date();
    const oneWeekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    return members.filter(member => {
      if (!member.membership_end_date) return false;
      const endDate = new Date(member.membership_end_date);
      return endDate <= oneWeekFromNow && endDate >= today;
    });
  };

  const expiringMembers = getExpiringMembers();

  if (expiringMembers.length === 0) {
    return null;
  }

  return (
    <Alert className="border-orange-200 bg-orange-50">
      <AlertTriangle className="h-4 w-4 text-orange-600" />
      <AlertDescription className="text-orange-800">
        {expiringMembers.length} member{expiringMembers.length > 1 ? 's' : ''} 
        {expiringMembers.length > 1 ? ' have memberships' : ' has a membership'} expiring within the next week.
      </AlertDescription>
    </Alert>
  );
};

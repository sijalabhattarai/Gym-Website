
import { Card, CardContent } from '@/components/ui/card';
import { Users, AlertTriangle, DollarSign } from 'lucide-react';
import type { GymMember } from '@/types/gymMember';

interface MemberStatsProps {
  members: GymMember[];
  expiringCount: number;
}

export const MemberStats = ({ members, expiringCount }: MemberStatsProps) => {
  const activeMembersCount = members.filter(m => m.membership_status === 'active').length;
  
  const calculateTotalRevenue = () => {
    const planPrices = {
      'basic': 2900,
      'premium': 5900,
      'family': 9900
    };
    
    return members
      .filter(member => member.membership_status === 'active')
      .reduce((total, member) => {
        const price = planPrices[member.membership_plan?.toLowerCase() as keyof typeof planPrices] || 0;
        return total + price;
      }, 0);
  };

  const formatNepaliCurrency = (amount: number) => {
    return `₨ ${amount.toLocaleString()}`;
  };

  const totalRevenue = calculateTotalRevenue();

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Users className="h-6 w-6 text-blue-600" />
            <div>
              <div className="text-2xl font-bold">{members.length}</div>
              <p className="text-sm text-muted-foreground">Total Members</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Users className="h-6 w-6 text-green-600" />
            <div>
              <div className="text-2xl font-bold text-green-600">{activeMembersCount}</div>
              <p className="text-sm text-muted-foreground">Active Members</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-6 w-6 text-orange-600" />
            <div>
              <div className="text-2xl font-bold text-orange-600">{expiringCount}</div>
              <p className="text-sm text-muted-foreground">Expiring Soon</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <DollarSign className="h-6 w-6 text-purple-600" />
            <div>
              <div className="text-2xl font-bold text-purple-600">{formatNepaliCurrency(totalRevenue)}</div>
              <p className="text-sm text-muted-foreground">Monthly Revenue</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

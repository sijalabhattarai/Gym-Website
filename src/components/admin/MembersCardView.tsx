
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Phone, MessageCircle, FileText, CheckCircle, MoreVertical } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import type { GymMember } from '@/types/gymMember';

interface MembersCardViewProps {
  members: GymMember[];
  isLoading: boolean;
  searchTerm: string;
  onEditMember: (member: GymMember) => void;
  onDeleteMember: (id: string) => void;
  isDeleting: boolean;
}

export const MembersCardView = ({ 
  members, 
  isLoading, 
  searchTerm, 
  onEditMember, 
  onDeleteMember, 
  isDeleting 
}: MembersCardViewProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlanExpiredBadge = (member: GymMember) => {
    if (!member.membership_end_date) return null;
    
    const endDate = new Date(member.membership_end_date);
    const today = new Date();
    
    if (endDate < today) {
      return (
        <Badge className="bg-red-600 hover:bg-red-700 text-white absolute top-2 right-2 z-10 font-semibold text-xs px-2 py-1 shadow-lg border-0">
          Plan Expired
        </Badge>
      );
    }
    return null;
  };

  const getMembershipAmount = (plan: string) => {
    const amounts = {
      'basic': 2900,
      'premium': 5900,
      'family': 9900
    };
    return amounts[plan?.toLowerCase() as keyof typeof amounts] || 0;
  };

  const getDueAmount = (member: GymMember) => {
    if (member.membership_status === 'active') return 0;
    return getMembershipAmount(member.membership_plan || 'basic');
  };

  const formatNepaliCurrency = (amount: number) => {
    return `₨ ${amount.toLocaleString()}`;
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const filteredMembers = members.filter(member =>
    member.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {filteredMembers.map((member) => (
        <Card key={member.id} className="relative hover:shadow-lg transition-shadow bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 overflow-hidden">
          {getPlanExpiredBadge(member)}
          
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <Avatar className="h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0">
                  <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold text-xs sm:text-sm">
                    {getInitials(member.full_name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm sm:text-base truncate">{member.full_name}</h3>
                  <p className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 font-medium">M ID: {member.id.slice(-3)}</p>
                </div>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 h-8 w-8 p-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
                  <DropdownMenuItem onClick={() => onEditMember(member)} className="text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
                    Edit Member
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => onDeleteMember(member.id)}
                    className="text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                    disabled={isDeleting}
                  >
                    Delete Member
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="space-y-2 sm:space-y-3 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">Mobile</span>
                <span className="text-xs sm:text-sm font-semibold text-gray-900 dark:text-gray-100 truncate ml-2">{member.phone || 'N/A'}</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">Due Amount</span>
                <span className="text-xs sm:text-sm font-bold text-red-600 dark:text-red-400">
                  {formatNepaliCurrency(getDueAmount(member))}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">Total Plan</span>
                <span className="text-xs sm:text-sm font-semibold text-green-600 dark:text-green-400 truncate ml-2">
                  {member.membership_plan ? member.membership_plan.charAt(0).toUpperCase() + member.membership_plan.slice(1) : 'N/A'}
                </span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">Plan Expiry</span>
                <span className="text-xs sm:text-sm font-semibold text-green-600 dark:text-green-400">
                  {member.membership_end_date 
                    ? new Date(member.membership_end_date).toLocaleDateString('en-CA')
                    : 'N/A'
                  }
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div className="flex flex-wrap gap-1 sm:gap-2 w-full sm:w-auto">
                <Button variant="outline" size="sm" className="flex items-center gap-1 text-xs px-2 py-1 h-7 sm:h-8 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex-1 sm:flex-none">
                  <Phone className="h-3 w-3" />
                  <span className="hidden sm:inline">Call</span>
                </Button>
                <Button variant="outline" size="sm" className="flex items-center gap-1 text-xs px-2 py-1 h-7 sm:h-8 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex-1 sm:flex-none">
                  <MessageCircle className="h-3 w-3" />
                  <span className="hidden sm:inline">WhatsApp</span>
                </Button>
                <Button variant="outline" size="sm" className="flex items-center gap-1 text-xs px-2 py-1 h-7 sm:h-8 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex-1 sm:flex-none">
                  <FileText className="h-3 w-3" />
                  <span className="hidden sm:inline">Review</span>
                </Button>
              </div>
              
              {member.membership_status === 'active' && (
                <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 h-7 sm:h-8 text-xs font-medium w-full sm:w-auto mt-2 sm:mt-0">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Punch In
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
      
      {filteredMembers.length === 0 && (
        <div className="col-span-full text-center py-8">
          <p className="text-muted-foreground text-sm sm:text-base">
            {searchTerm ? 'No members found matching your search.' : 'No members yet. Add your first member to get started.'}
          </p>
        </div>
      )}
    </div>
  );
};

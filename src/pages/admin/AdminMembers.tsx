
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Users, Plus, Grid, List } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { AdminBackButton } from '@/components/admin/AdminBackButton';
import { MemberDialog } from '@/components/admin/MemberDialog';
import { MemberStats } from '@/components/admin/MemberStats';
import { ExpiringMembersAlert } from '@/components/admin/ExpiringMembersAlert';
import { MemberSearch } from '@/components/admin/MemberSearch';
import { MembersList } from '@/components/admin/MembersList';
import { MembersCardView } from '@/components/admin/MembersCardView';
import { MemberFilters } from '@/components/admin/MemberFilters';
import { useGymMembers } from '@/hooks/useGymMembers';
import type { GymMember } from '@/types/gymMember';

const AdminMembers = () => {
  const { members, isLoading, createMember, updateMember, deleteMember } = useGymMembers();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMember, setSelectedMember] = useState<GymMember | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create');
  const [viewMode, setViewMode] = useState<'card' | 'list'>('card');
  
  // Filter states
  const [selectedPlan, setSelectedPlan] = useState('all');
  const [selectedService, setSelectedService] = useState('all');
  const [selectedMemberFilter, setSelectedMemberFilter] = useState('created');
  const [selectedTraining, setSelectedTraining] = useState('general');

  // Filter and sort members based on current filters
  const filteredAndSortedMembers = useMemo(() => {
    let filtered = members.filter(member => {
      // Search filter
      const matchesSearch = member.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           member.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      if (!matchesSearch) return false;

      // Plan filter
      if (selectedPlan !== 'all') {
        if (!member.membership_plan || member.membership_plan !== selectedPlan) {
          return false;
        }
      }

      // Service/Status filter
      if (selectedService !== 'all') {
        // Map filter values to actual status values
        let statusToMatch = selectedService;
        if (selectedService === 'expired') {
          // Check if membership is expired by date
          if (member.membership_end_date) {
            const endDate = new Date(member.membership_end_date);
            const today = new Date();
            const isExpired = endDate < today;
            if (!isExpired) return false;
          } else {
            return false;
          }
        } else {
          if (member.membership_status !== statusToMatch) {
            return false;
          }
        }
      }

      return true;
    });

    // Sort members based on selected order
    switch (selectedMemberFilter) {
      case 'name':
        filtered.sort((a, b) => a.full_name.localeCompare(b.full_name));
        break;
      case 'expiry':
        filtered.sort((a, b) => {
          const dateA = a.membership_end_date ? new Date(a.membership_end_date) : new Date('2099-12-31');
          const dateB = b.membership_end_date ? new Date(b.membership_end_date) : new Date('2099-12-31');
          return dateA.getTime() - dateB.getTime();
        });
        break;
      case 'created':
      default:
        filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
    }

    return filtered;
  }, [members, searchTerm, selectedPlan, selectedService, selectedMemberFilter]);

  const openCreateDialog = () => {
    setSelectedMember(null);
    setDialogMode('create');
    setIsDialogOpen(true);
  };

  const openEditDialog = (member: GymMember) => {
    setSelectedMember(member);
    setDialogMode('edit');
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await deleteMember.mutateAsync(id);
      } catch (error) {
        console.error('Failed to delete member:', error);
      }
    }
  };

  const getExpiringMembersCount = () => {
    const today = new Date();
    const oneWeekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    return members.filter(member => {
      if (!member.membership_end_date) return false;
      const endDate = new Date(member.membership_end_date);
      return endDate <= oneWeekFromNow && endDate >= today;
    }).length;
  };

  const handleBatchAction = () => {
    console.log('Batch action clicked for members:', filteredAndSortedMembers.map(m => m.id));
    // TODO: Implement batch actions functionality
  };

  return (
    <AdminLayout>
      <div className="space-y-4 sm:space-y-6">
        <AdminBackButton />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-primary" />
            <h1 className="text-2xl sm:text-3xl font-bold">All Members</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex border rounded-lg">
              <Button
                variant={viewMode === 'card' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('card')}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
            <Button onClick={openCreateDialog} className="gap-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Member</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </div>
        </div>

        <ExpiringMembersAlert members={members} />

        <MemberStats 
          members={members} 
          expiringCount={getExpiringMembersCount()} 
        />

        <MemberFilters
          selectedPlan={selectedPlan}
          selectedService={selectedService}
          selectedMember={selectedMemberFilter}
          selectedTraining={selectedTraining}
          onPlanChange={setSelectedPlan}
          onServiceChange={setSelectedService}
          onMemberChange={setSelectedMemberFilter}
          onTrainingChange={setSelectedTraining}
          onBatchAction={handleBatchAction}
        />

        <MemberSearch 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        {viewMode === 'card' ? (
          <MembersCardView
            members={filteredAndSortedMembers}
            isLoading={isLoading}
            searchTerm=""
            onEditMember={openEditDialog}
            onDeleteMember={handleDelete}
            isDeleting={deleteMember.isPending}
          />
        ) : (
          <MembersList
            members={filteredAndSortedMembers}
            isLoading={isLoading}
            searchTerm=""
            onEditMember={openEditDialog}
            onDeleteMember={handleDelete}
            isDeleting={deleteMember.isPending}
          />
        )}

        <MemberDialog
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          member={selectedMember}
          mode={dialogMode}
          onSave={dialogMode === 'create' ? createMember.mutateAsync : updateMember.mutateAsync}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminMembers;

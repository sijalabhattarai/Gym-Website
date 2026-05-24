
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useGymMembers } from '@/hooks/useGymMembers';
import { MemberDialog } from './MemberDialog';
import { Users, UserPlus, Edit, Trash2, AlertTriangle, Calendar } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export const MemberManagement = () => {
  const { members, isLoading, createMember, updateMember, deleteMember } = useGymMembers();
  const [selectedMember, setSelectedMember] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<'create' | 'edit'>('create');

  const handleCreateMember = () => {
    setSelectedMember(null);
    setDialogMode('create');
    setIsDialogOpen(true);
  };

  const handleEditMember = (member: any) => {
    setSelectedMember(member);
    setDialogMode('edit');
    setIsDialogOpen(true);
  };

  const handleDeleteMember = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this member? This action cannot be undone.')) {
      deleteMember.mutate(id);
    }
  };

  const handleSaveMember = async (data: any) => {
    try {
      if (dialogMode === 'create') {
        await createMember.mutateAsync(data);
      } else {
        await updateMember.mutateAsync(data);
      }
    } catch (error) {
      // Error is already handled by the mutation
      throw error;
    }
  };

  // Check for memberships expiring soon (within 7 days)
  const getExpiringMembers = () => {
    const now = new Date();
    const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    return members.filter(member => {
      if (!member.membership_end_date || member.membership_status !== 'active') return false;
      const endDate = new Date(member.membership_end_date);
      return endDate <= sevenDaysFromNow && endDate >= now;
    });
  };

  const getExpiredMembers = () => {
    const now = new Date();
    return members.filter(member => {
      if (!member.membership_end_date) return false;
      const endDate = new Date(member.membership_end_date);
      return endDate < now && member.membership_status === 'active';
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
      case 'expired': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'member': return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString();
  };

  const expiringMembers = getExpiringMembers();
  const expiredMembers = getExpiredMembers();

  if (isLoading) {
    return (
      <Card className="border-2 border-gray-200 shadow-lg dark:border-gray-700">
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Membership Alerts */}
      {expiredMembers.length > 0 && (
        <Alert className="border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800 dark:text-red-200">
            <strong>{expiredMembers.length}</strong> member(s) have expired memberships that need attention.
          </AlertDescription>
        </Alert>
      )}

      {expiringMembers.length > 0 && (
        <Alert className="border-orange-200 bg-orange-50 dark:border-orange-900 dark:bg-orange-950">
          <Calendar className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800 dark:text-orange-200">
            <strong>{expiringMembers.length}</strong> member(s) have memberships expiring within 7 days.
          </AlertDescription>
        </Alert>
      )}

      <Card className="border-2 border-gray-200 shadow-lg dark:border-gray-700">
        <CardHeader className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center text-xl">
                <Users className="h-6 w-6 mr-3 text-primary" />
                Member Management ({members.length} total)
              </CardTitle>
              <CardDescription>
                Create, edit, and manage gym members and their memberships
              </CardDescription>
            </div>
            <Button 
              onClick={handleCreateMember} 
              className="bg-primary hover:bg-primary/90 shadow-md"
              disabled={createMember.isPending}
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Add Member
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6 bg-white dark:bg-gray-900">
          <div className="rounded-md border border-gray-200 dark:border-gray-700 shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50 dark:bg-gray-800">
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {members.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No members found. Click "Add Member" to create the first member.
                    </TableCell>
                  </TableRow>
                ) : (
                  members.map((member) => {
                    const isExpiring = expiringMembers.some(m => m.id === member.id);
                    const isExpired = expiredMembers.some(m => m.id === member.id);
                    
                    return (
                      <TableRow 
                        key={member.id} 
                        className={`hover:bg-gray-50 dark:hover:bg-gray-800 ${
                          isExpired ? 'bg-red-50 dark:bg-red-950/20' : 
                          isExpiring ? 'bg-orange-50 dark:bg-orange-950/20' : ''
                        }`}
                      >
                        <TableCell className="font-medium">{member.full_name}</TableCell>
                        <TableCell>{member.email}</TableCell>
                        <TableCell>
                          <Badge className={getRoleColor(member.role)}>
                            {member.role}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {member.membership_plan ? (
                            <Badge variant="outline">
                              {member.membership_plan}
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Badge className={getStatusColor(member.membership_status)}>
                              {member.membership_status}
                            </Badge>
                            {isExpired && <AlertTriangle className="h-4 w-4 text-red-500" />}
                            {isExpiring && <Calendar className="h-4 w-4 text-orange-500" />}
                          </div>
                        </TableCell>
                        <TableCell>{formatDate(member.membership_start_date)}</TableCell>
                        <TableCell>
                          <span className={isExpired ? 'text-red-600 font-medium' : isExpiring ? 'text-orange-600 font-medium' : ''}>
                            {formatDate(member.membership_end_date)}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditMember(member)}
                              className="hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteMember(member.id)}
                              className="text-destructive hover:text-destructive hover:bg-red-50 dark:hover:bg-red-900/20"
                              disabled={deleteMember.isPending}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>

          <MemberDialog
            open={isDialogOpen}
            onOpenChange={setIsDialogOpen}
            member={selectedMember}
            mode={dialogMode}
            onSave={handleSaveMember}
          />
        </CardContent>
      </Card>
    </div>
  );
};

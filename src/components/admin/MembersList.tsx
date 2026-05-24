
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Edit, Trash2 } from 'lucide-react';
import type { GymMember } from '@/types/gymMember';

interface MembersListProps {
  members: GymMember[];
  isLoading: boolean;
  searchTerm: string;
  onEditMember: (member: GymMember) => void;
  onDeleteMember: (id: string) => void;
  isDeleting: boolean;
}

export const MembersList = ({ 
  members, 
  isLoading, 
  searchTerm, 
  onEditMember, 
  onDeleteMember, 
  isDeleting 
}: MembersListProps) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'inactive': return 'bg-yellow-100 text-yellow-800';
      case 'expired': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredMembers = members.filter(member =>
    member.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Members ({filteredMembers.length})</CardTitle>
        <CardDescription>Manage gym members and their subscriptions</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Users className="h-4 w-4" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold">{member.full_name}</h3>
                      <Badge className={getStatusColor(member.membership_status)}>
                        {member.membership_status}
                      </Badge>
                      {member.role === 'admin' && (
                        <Badge variant="secondary">Admin</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{member.email}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>Plan: {member.membership_plan || 'N/A'}</span>
                      {member.membership_end_date && (
                        <span>Expires: {new Date(member.membership_end_date).toLocaleDateString()}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onEditMember(member)}
                  >
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => onDeleteMember(member.id)}
                    disabled={isDeleting}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
            
            {filteredMembers.length === 0 && !isLoading && (
              <div className="text-center py-8">
                <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">
                  {searchTerm ? 'No members found matching your search.' : 'No members yet. Add your first member to get started.'}
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

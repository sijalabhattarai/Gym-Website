
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { GymMember, CreateMemberData } from '@/hooks/useGymMembers';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

interface MemberDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  member?: GymMember | null;
  mode: 'create' | 'edit';
  onSave: (data: CreateMemberData | (Partial<GymMember> & { id: string })) => Promise<any>;
}

export const MemberDialog = ({ open, onOpenChange, member, mode, onSave }: MemberDialogProps) => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    role: 'member' as 'admin' | 'member',
    membership_plan: 'basic' as 'basic' | 'premium' | 'family',
    membership_status: 'active' as 'active' | 'inactive' | 'expired',
    membership_start_date: '',
    membership_end_date: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (member && mode === 'edit') {
      setFormData({
        full_name: member.full_name || '',
        email: member.email || '',
        phone: member.phone || '',
        role: member.role || 'member',
        membership_plan: member.membership_plan || 'basic',
        membership_status: member.membership_status || 'active',
        membership_start_date: member.membership_start_date ? member.membership_start_date.split('T')[0] : '',
        membership_end_date: member.membership_end_date ? member.membership_end_date.split('T')[0] : '',
      });
    } else {
      // Reset form for create mode
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        role: 'member',
        membership_plan: 'basic',
        membership_status: 'active',
        membership_start_date: today,
        membership_end_date: '',
      });
    }
    setError(null);
  }, [member, mode, open]);

  const calculateEndDate = (startDate: string, plan: string) => {
    if (!startDate) return '';
    const start = new Date(startDate);
    const months = plan === 'basic' ? 1 : plan === 'premium' ? 3 : 6;
    const end = new Date(start);
    end.setMonth(end.getMonth() + months);
    return end.toISOString().split('T')[0];
  };

  const validateForm = () => {
    if (!formData.full_name.trim()) {
      setError('Full name is required');
      return false;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address');
      return false;
    }
    if (!formData.membership_start_date) {
      setError('Membership start date is required');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      const endDate = formData.membership_end_date || calculateEndDate(formData.membership_start_date, formData.membership_plan);
      
      if (mode === 'edit' && member) {
        await onSave({ 
          id: member.id, 
          ...formData,
          membership_end_date: endDate 
        });
      } else {
        await onSave({ 
          ...formData, 
          membership_start_date: formData.membership_start_date,
          membership_end_date: endDate
        } as CreateMemberData);
      }
      
      onOpenChange(false);
    } catch (error: any) {
      console.error('Error saving member:', error);
      setError(error?.message || 'Failed to save member');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlanChange = (value: string) => {
    const newEndDate = calculateEndDate(formData.membership_start_date, value);
    setFormData({ 
      ...formData, 
      membership_plan: value as 'basic' | 'premium' | 'family',
      membership_end_date: newEndDate
    });
  };

  const handleStartDateChange = (value: string) => {
    const newEndDate = calculateEndDate(value, formData.membership_plan);
    setFormData({ 
      ...formData, 
      membership_start_date: value,
      membership_end_date: newEndDate
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === 'create' ? 'Add New Member' : 'Edit Member'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'create' 
              ? 'Create a new gym member profile with membership details'
              : 'Update member information and membership settings'
            }
          </DialogDescription>
        </DialogHeader>
        
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="full_name">Full Name *</Label>
            <Input
              id="full_name"
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              placeholder="Enter full name"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="Enter email address"
              required
              disabled={mode === 'edit'}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="Enter phone number"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select value={formData.role} onValueChange={(value: any) => setFormData({ ...formData, role: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="membership_status">Status</Label>
              <Select value={formData.membership_status} onValueChange={(value: any) => setFormData({ ...formData, membership_status: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="membership_plan">Membership Plan</Label>
            <Select 
              value={formData.membership_plan} 
              onValueChange={handlePlanChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="basic">Basic (₨2,900/month)</SelectItem>
                <SelectItem value="premium">Standard/Premium (₨4,900-7,900/month)</SelectItem>
                <SelectItem value="family">Family (₨12,900/month)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="membership_start_date">Start Date *</Label>
              <Input
                id="membership_start_date"
                type="date"
                value={formData.membership_start_date}
                onChange={(e) => handleStartDateChange(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="membership_end_date">End Date</Label>
              <Input
                id="membership_end_date"
                type="date"
                value={formData.membership_end_date}
                onChange={(e) => setFormData({ ...formData, membership_end_date: e.target.value })}
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => onOpenChange(false)} 
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : mode === 'create' ? 'Create Member' : 'Update Member'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

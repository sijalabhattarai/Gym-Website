
import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useGymMembers } from '@/hooks/useGymMembers';
import { useNotifications, CreateNotificationData, Notification } from '@/hooks/useNotifications';
import { Calendar, Users, X } from 'lucide-react';

interface NotificationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  notification?: Notification | null;
}

export const NotificationDialog = ({ open, onOpenChange, notification }: NotificationDialogProps) => {
  const [formData, setFormData] = useState<{
    title: string;
    message: string;
    type: 'class_reminder' | 'membership' | 'announcement' | 'payment';
    scheduledAt: string;
    sendToAll: boolean;
    selectedMembers: string[];
  }>({
    title: '',
    message: '',
    type: 'announcement',
    scheduledAt: '',
    sendToAll: false,
    selectedMembers: []
  });

  const { members } = useGymMembers();
  const { createNotification } = useNotifications();

  // Populate form when editing
  useEffect(() => {
    if (notification) {
      setFormData({
        title: notification.title,
        message: notification.message,
        type: notification.type,
        scheduledAt: notification.scheduled_at ? new Date(notification.scheduled_at).toISOString().slice(0, 16) : '',
        sendToAll: notification.recipients.length === 0,
        selectedMembers: notification.recipients
      });
    } else {
      setFormData({
        title: '',
        message: '',
        type: 'announcement',
        scheduledAt: '',
        sendToAll: false,
        selectedMembers: []
      });
    }
  }, [notification]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const recipients = formData.sendToAll ? [] : formData.selectedMembers;
    
    const notificationData: CreateNotificationData = {
      title: formData.title,
      message: formData.message,
      type: formData.type,
      recipients,
      ...(formData.scheduledAt && { scheduled_at: formData.scheduledAt })
    };

    try {
      await createNotification.mutateAsync(notificationData);
      onOpenChange(false);
      setFormData({
        title: '',
        message: '',
        type: 'announcement',
        scheduledAt: '',
        sendToAll: false,
        selectedMembers: []
      });
    } catch (error) {
      console.error('Failed to create notification:', error);
    }
  };

  const handleMemberToggle = (memberId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        selectedMembers: [...prev.selectedMembers, memberId]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        selectedMembers: prev.selectedMembers.filter(id => id !== memberId)
      }));
    }
  };

  const handleSelectAll = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      sendToAll: checked,
      selectedMembers: checked ? [] : prev.selectedMembers
    }));
  };

  const activeMemberCount = members.filter(m => m.membership_status === 'active').length;
  const selectedCount = formData.sendToAll ? activeMemberCount : formData.selectedMembers.length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            {notification ? 'Edit Notification' : 'Create Notification'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Notification title"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value: any) => setFormData(prev => ({ ...prev, type: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="class_reminder">Class Reminder</SelectItem>
                  <SelectItem value="membership">Membership</SelectItem>
                  <SelectItem value="announcement">Announcement</SelectItem>
                  <SelectItem value="payment">Payment</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
              placeholder="Enter your notification message..."
              rows={4}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="scheduledAt">Schedule For (Optional)</Label>
            <Input
              id="scheduledAt"
              type="datetime-local"
              value={formData.scheduledAt}
              onChange={(e) => setFormData(prev => ({ ...prev, scheduledAt: e.target.value }))}
            />
          </div>

          {/* Recipients Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Recipients
              </CardTitle>
              <CardDescription>
                Select who should receive this notification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="sendToAll"
                    checked={formData.sendToAll}
                    onCheckedChange={(checked) => handleSelectAll(checked === true)}
                  />
                  <Label htmlFor="sendToAll" className="font-medium">
                    Send to all active members
                  </Label>
                </div>
                <Badge variant="secondary">
                  {selectedCount} recipient{selectedCount !== 1 ? 's' : ''}
                </Badge>
              </div>

              {!formData.sendToAll && (
                <div className="border rounded-lg p-4 max-h-60 overflow-y-auto">
                  <div className="space-y-2">
                    {members.filter(m => m.membership_status === 'active').map((member) => (
                      <div key={member.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={`member-${member.id}`}
                          checked={formData.selectedMembers.includes(member.id)}
                          onCheckedChange={(checked) => handleMemberToggle(member.id, checked === true)}
                        />
                        <Label
                          htmlFor={`member-${member.id}`}
                          className="flex-1 cursor-pointer flex items-center justify-between"
                        >
                          <span>{member.full_name}</span>
                          <span className="text-sm text-muted-foreground">{member.email}</span>
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={createNotification.isPending || selectedCount === 0}
            >
              {createNotification.isPending 
                ? (notification ? 'Updating...' : 'Creating...') 
                : (notification ? 'Update Notification' : 'Create Notification')
              }
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

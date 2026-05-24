import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, Plus, Send, Users, Calendar, AlertCircle, Clock } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { AdminBackButton } from '@/components/admin/AdminBackButton';
import { NotificationDialog } from '@/components/admin/NotificationDialog';
import { useNotifications, type Notification } from '@/hooks/useNotifications';
import { useState } from 'react';

const AdminNotifications = () => {
  const { notifications, isLoading, createNotification, sendNotification, deleteNotification } = useNotifications();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingNotification, setEditingNotification] = useState<Notification | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent': return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'scheduled': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'draft': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'class_reminder': return <Calendar className="h-4 w-4" />;
      case 'membership': return <AlertCircle className="h-4 w-4" />;
      case 'announcement': return <Bell className="h-4 w-4" />;
      case 'payment': return <AlertCircle className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const handleSendNotification = async (id: string) => {
    try {
      await sendNotification.mutateAsync(id);
    } catch (error) {
      console.error('Failed to send notification:', error);
    }
  };

  const handleDeleteNotification = async (id: string) => {
    try {
      await deleteNotification.mutateAsync(id);
    } catch (error) {
      console.error('Failed to delete notification:', error);
    }
  };

  const handleEditNotification = (notification: Notification) => {
    setEditingNotification(notification);
    setIsCreateDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsCreateDialogOpen(false);
    setEditingNotification(null);
  };

  const sentToday = notifications.filter(n => {
    if (!n.sent_at) return false;
    const today = new Date().toDateString();
    const sentDate = new Date(n.sent_at).toDateString();
    return today === sentDate;
  }).length;

  const scheduledCount = notifications.filter(n => n.status === 'scheduled').length;
  const totalRecipients = notifications.reduce((sum, n) => sum + n.recipients.length, 0);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <AdminBackButton />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold">Notification Center</h1>
          </div>
          <Button onClick={() => setIsCreateDialogOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Create Notification
          </Button>
        </div>
        
        <p className="text-muted-foreground">Manage and send notifications to gym members</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Send className="h-8 w-8 text-green-600" />
                <div>
                  <div className="text-2xl font-bold text-green-600">{sentToday}</div>
                  <p className="text-sm text-muted-foreground">Sent Today</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-8 w-8 text-blue-600" />
                <div>
                  <div className="text-2xl font-bold text-blue-600">{scheduledCount}</div>
                  <p className="text-sm text-muted-foreground">Scheduled</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Users className="h-8 w-8 text-purple-600" />
                <div>
                  <div className="text-2xl font-bold text-purple-600">{totalRecipients}</div>
                  <p className="text-sm text-muted-foreground">Total Recipients</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card/50 backdrop-blur border-border/50">
          <CardHeader>
            <CardTitle>Recent Notifications</CardTitle>
            <CardDescription>Manage and track your notification campaigns</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : (
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className="flex items-start justify-between p-4 rounded-lg bg-background/50 border border-border/50 hover:border-border transition-colors"
                  >
                    <div className="flex items-start gap-3 flex-1">
                      <div className="p-2 bg-primary/10 rounded-lg mt-1">
                        {getTypeIcon(notification.type)}
                      </div>
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-lg">{notification.title}</h3>
                          <Badge 
                            variant="outline" 
                            className={`${getStatusColor(notification.status)} border`}
                          >
                            {notification.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {notification.recipients.length} recipient{notification.recipients.length !== 1 ? 's' : ''}
                          </span>
                          {notification.sent_at && (
                            <span className="flex items-center gap-1">
                              <Send className="h-3 w-3" />
                              Sent: {new Date(notification.sent_at).toLocaleString()}
                            </span>
                          )}
                          {notification.scheduled_at && !notification.sent_at && (
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Scheduled: {new Date(notification.scheduled_at).toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      {notification.status === 'draft' && (
                        <Button 
                          size="sm" 
                          onClick={() => handleSendNotification(notification.id)}
                          disabled={sendNotification.isPending}
                          className="bg-primary hover:bg-primary/90"
                        >
                          Confirm
                        </Button>
                      )}
                      {notification.status !== 'sent' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditNotification(notification)}
                          className="bg-background hover:bg-accent"
                        >
                          Edit
                        </Button>
                      )}
                      <Button 
                        variant="destructive" 
                        size="sm"
                        onClick={() => handleDeleteNotification(notification.id)}
                        disabled={deleteNotification.isPending}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
                
                {notifications.length === 0 && (
                  <div className="text-center py-12">
                    <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No notifications yet. Create your first notification to get started.</p>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <NotificationDialog
          open={isCreateDialogOpen}
          onOpenChange={handleCloseDialog}
          notification={editingNotification}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminNotifications;

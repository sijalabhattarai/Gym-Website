
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'class_reminder' | 'membership' | 'announcement' | 'payment';
  recipients: string[];
  status: 'draft' | 'scheduled' | 'sent';
  scheduled_at?: string;
  sent_at?: string;
  created_at: string;
  updated_at: string;
}

export interface CreateNotificationData {
  title: string;
  message: string;
  type: 'class_reminder' | 'membership' | 'announcement' | 'payment';
  recipients: string[];
  scheduled_at?: string;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'HIIT Class Reminder',
    message: 'Your HIIT class starts in 30 minutes!',
    type: 'class_reminder',
    recipients: ['john@example.com', 'jane@example.com'],
    status: 'sent',
    sent_at: new Date(Date.now() - 3600000).toISOString(),
    created_at: new Date(Date.now() - 7200000).toISOString(),
    updated_at: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: '2',
    title: 'Membership Renewal',
    message: 'Your membership expires in 7 days. Please renew to continue enjoying our services.',
    type: 'membership',
    recipients: ['member@example.com'],
    status: 'scheduled',
    scheduled_at: new Date(Date.now() + 86400000).toISOString(),
    created_at: new Date(Date.now() - 1800000).toISOString(),
    updated_at: new Date(Date.now() - 1800000).toISOString(),
  },
];

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setNotifications(mockNotifications);
  }, []);

  const createNotification = {
    mutateAsync: async (notificationData: CreateNotificationData) => {
      setIsLoading(true);
      try {
        const newNotification: Notification = {
          id: crypto.randomUUID(),
          ...notificationData,
          status: 'draft',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };
        
        setNotifications(prev => [...prev, newNotification]);
        
        toast({
          title: "Success",
          description: "Notification created successfully!",
        });
        
        return newNotification;
      } catch (error) {
        console.error('Error creating notification:', error);
        toast({
          title: "Error",
          description: "Failed to create notification. Please try again.",
          variant: "destructive",
        });
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    isPending: isLoading,
  };

  const sendNotification = {
    mutateAsync: async (id: string) => {
      setIsLoading(true);
      try {
        setNotifications(prev => prev.map(notification => 
          notification.id === id 
            ? { 
                ...notification, 
                status: 'sent' as const,
                sent_at: new Date().toISOString(),
                updated_at: new Date().toISOString() 
              }
            : notification
        ));
        
        toast({
          title: "Success",
          description: "Notification sent successfully!",
        });
      } catch (error) {
        console.error('Error sending notification:', error);
        toast({
          title: "Error",
          description: "Failed to send notification. Please try again.",
          variant: "destructive",
        });
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    isPending: isLoading,
  };

  const deleteNotification = {
    mutateAsync: async (id: string) => {
      setIsLoading(true);
      try {
        setNotifications(prev => prev.filter(notification => notification.id !== id));
        
        toast({
          title: "Success",
          description: "Notification deleted successfully!",
        });
      } catch (error) {
        console.error('Error deleting notification:', error);
        toast({
          title: "Error",
          description: "Failed to delete notification. Please try again.",
          variant: "destructive",
        });
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    isPending: isLoading,
  };

  return {
    notifications,
    isLoading,
    createNotification,
    sendNotification,
    deleteNotification,
  };
};

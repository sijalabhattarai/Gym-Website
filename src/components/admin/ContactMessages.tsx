import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Mail, Calendar, User, MessageSquare, Eye, Trash2, RefreshCw, Clock, Phone } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import React from 'react';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
  updated_at: string;
}

interface ParsedMessage {
  subject: string;
  content: string;
  phone?: string;
}

const ContactMessages = () => {
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const { toast } = useToast();

  // Parse message content to extract structured information
  const parseMessage = (message: string): ParsedMessage => {
    const lines = message.split('\n').filter(line => line.trim());
    let subject = '';
    let content = '';
    let phone = '';

    for (const line of lines) {
      const trimmedLine = line.trim();
      
      if (trimmedLine.toLowerCase().startsWith('subject:')) {
        subject = trimmedLine.replace(/^subject:\s*/i, '');
      } else if (trimmedLine.toLowerCase().startsWith('phone:')) {
        phone = trimmedLine.replace(/^phone:\s*/i, '');
      } else if (!trimmedLine.toLowerCase().startsWith('subject:') && !trimmedLine.toLowerCase().startsWith('phone:')) {
        content += (content ? ' ' : '') + trimmedLine;
      }
    }

    // If no explicit subject found, use first part of content as subject
    if (!subject && content) {
      const words = content.split(' ');
      if (words.length > 5) {
        subject = words.slice(0, 5).join(' ') + '...';
        content = content;
      } else {
        subject = content;
      }
    }

    return {
      subject: subject || 'No subject',
      content: content || message,
      phone: phone || undefined
    };
  };

  const { data: messages = [], isLoading, refetch } = useQuery({
    queryKey: ['contact-messages'],
    queryFn: async () => {
      console.log('Fetching contact messages...');
      const { data, error } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Error fetching contact messages:', error);
        throw error;
      }

      console.log('Contact messages fetched:', data);
      return data as ContactMessage[];
    },
    refetchInterval: 5000,
  });

  // Add real-time subscription for new messages
  React.useEffect(() => {
    const channel = supabase
      .channel('contact_messages_realtime')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'contact_messages'
        },
        (payload) => {
          console.log('Real-time contact message update:', payload);
          refetch();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [refetch]);

  const markAsRead = async (messageId: string) => {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .update({ is_read: true })
        .eq('id', messageId);

      if (error) throw error;

      toast({
        title: "Message marked as read",
        description: "The message status has been updated.",
      });

      refetch();
    } catch (error) {
      console.error('Error updating message status:', error);
      toast({
        title: "Error",
        description: "Failed to update message status.",
        variant: "destructive",
      });
    }
  };

  const deleteMessage = async (messageId: string) => {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .delete()
        .eq('id', messageId);

      if (error) throw error;

      toast({
        title: "Message deleted",
        description: "The message has been permanently deleted.",
      });

      refetch();
    } catch (error) {
      console.error('Error deleting message:', error);
      toast({
        title: "Error",
        description: "Failed to delete message.",
        variant: "destructive",
      });
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours} ${diffInHours === 1 ? 'hour' : 'hours'} ago`;
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  if (isLoading) {
    return (
      <Card className="shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-xl">
            <MessageSquare className="h-5 w-5 text-primary" />
            Contact Messages
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-12">
            <div className="flex flex-col items-center gap-3">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <p className="text-sm text-muted-foreground">Loading messages...</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const unreadMessages = messages.filter(m => !m.is_read);

  return (
    <Card className="shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 justify-between">
          <div className="flex items-center gap-3">
            <MessageSquare className="h-5 w-5 text-primary" />
            <span className="text-xl">Contact Messages</span>
            <Badge variant="secondary" className="text-xs px-2">
              {messages.length} total
            </Badge>
            {unreadMessages.length > 0 && (
              <Badge variant="destructive" className="text-xs px-2 animate-pulse">
                {unreadMessages.length} new
              </Badge>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            className="gap-2 hover:bg-muted"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {messages.length === 0 ? (
          <div className="text-center py-12 px-6">
            <div className="bg-muted/30 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium mb-2">No messages yet</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Messages from your contact form will appear here
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              className="gap-2"
            >
              <RefreshCw className="h-4 w-4" />
              Check for messages
            </Button>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {messages.map((message) => {
              const parsedMessage = parseMessage(message.message);
              
              return (
                <div
                  key={message.id}
                  className={`p-4 transition-all duration-200 hover:bg-muted/50 ${
                    !message.is_read 
                      ? 'bg-primary/10 border-l-4 border-l-primary' 
                      : 'bg-card'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        !message.is_read ? 'bg-primary/20' : 'bg-muted'
                      }`}>
                        <User className="h-4 w-4 text-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{message.name}</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            <span>{message.email}</span>
                          </div>
                          {parsedMessage.phone && (
                            <div className="flex items-center gap-1">
                              <Phone className="h-3 w-3" />
                              <span>{parsedMessage.phone}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <Badge 
                        variant={!message.is_read ? "destructive" : "secondary"}
                        className="text-xs"
                      >
                        {message.is_read ? 'Read' : 'Unread'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {formatDate(message.created_at)}
                    </div>
                  </div>
                  
                  <div className="pl-11 mb-3">
                    <p className="text-sm font-medium text-foreground mb-1">
                      Subject: {parsedMessage.subject}
                    </p>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {parsedMessage.content.length > 100 ? 
                        parsedMessage.content.substring(0, 100) + '...' : 
                        parsedMessage.content
                      }
                    </p>
                  </div>
                  
                  <div className="flex gap-2 pl-11">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="default"
                          size="sm"
                          onClick={() => setSelectedMessage(message)}
                          className="gap-2"
                        >
                          <Eye className="h-4 w-4" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <MessageSquare className="h-5 w-5" />
                            Message from {message.name}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="space-y-6">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-sm font-medium text-muted-foreground">Name</label>
                              <p className="text-sm bg-muted/50 p-2 rounded">{message.name}</p>
                            </div>
                            <div className="space-y-1">
                              <label className="text-sm font-medium text-muted-foreground">Email</label>
                              <p className="text-sm bg-muted/50 p-2 rounded">{message.email}</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-sm font-medium text-muted-foreground">Received</label>
                              <p className="text-sm bg-muted/50 p-2 rounded">{new Date(message.created_at).toLocaleString()}</p>
                            </div>
                            <div className="space-y-1">
                              <label className="text-sm font-medium text-muted-foreground">Status</label>
                              <div className="p-2">
                                <Badge variant={!message.is_read ? "destructive" : "secondary"}>
                                  {message.is_read ? 'Read' : 'Unread'}
                                </Badge>
                              </div>
                            </div>
                          </div>

                          {parsedMessage.phone && (
                            <div className="space-y-1">
                              <label className="text-sm font-medium text-muted-foreground">Phone</label>
                              <p className="text-sm bg-muted/50 p-2 rounded">{parsedMessage.phone}</p>
                            </div>
                          )}

                          <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Subject</label>
                            <div className="bg-muted/50 rounded-lg p-3 border">
                              <p className="text-sm font-medium">{parsedMessage.subject}</p>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Message</label>
                            <div className="bg-muted/50 rounded-lg p-4 border">
                              <p className="text-sm whitespace-pre-wrap leading-relaxed">{parsedMessage.content}</p>
                            </div>
                          </div>
                          
                          <div className="flex gap-3 pt-4 border-t">
                            {!message.is_read && (
                              <Button
                                onClick={() => markAsRead(message.id)}
                                className="gap-2"
                              >
                                <Eye className="h-4 w-4" />
                                Mark as Read
                              </Button>
                            )}
                            <Button
                              variant="outline"
                              onClick={() => window.open(`mailto:${message.email}?subject=Re: ${parsedMessage.subject}&body=Hi ${message.name},%0D%0A%0D%0AThank you for contacting us regarding: ${parsedMessage.subject}%0D%0A%0D%0ABest regards,%0D%0AFitZone Team`)}
                              className="gap-2"
                            >
                              <Mail className="h-4 w-4" />
                              Reply via Email
                            </Button>
                            <Button
                              variant="destructive"
                              onClick={() => {
                                if (confirm('Are you sure you want to delete this message?')) {
                                  deleteMessage(message.id);
                                }
                              }}
                              className="gap-2"
                            >
                              <Trash2 className="h-4 w-4" />
                              Delete
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    {!message.is_read && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markAsRead(message.id)}
                        className="gap-2 text-green-600 hover:text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:text-green-300 dark:hover:bg-green-950"
                      >
                        Mark as Read
                      </Button>
                    )}
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        const parsed = parseMessage(message.message);
                        window.open(`mailto:${message.email}?subject=Re: ${parsed.subject}&body=Hi ${message.name},%0D%0A%0D%0AThank you for contacting us regarding: ${parsed.subject}%0D%0A%0D%0ABest regards,%0D%0AFitZone Team`);
                      }}
                      className="gap-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:text-blue-400 dark:hover:text-blue-300 dark:hover:bg-blue-950"
                    >
                      <Mail className="h-4 w-4" />
                      Reply
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ContactMessages;


import { useAuth } from '@/contexts/AuthContext';
import { useUserProfile } from '@/hooks/useUserProfile';
import { useGymMembers } from '@/hooks/useGymMembers';
import { useFitnessClasses } from '@/hooks/useFitnessClasses';
import { useGymSettings } from '@/hooks/useGymSettings';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { Users, Calendar, DollarSign, TrendingUp, Settings, BarChart3, Activity, Bell, UserPlus } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import React from 'react';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { data: userProfile } = useUserProfile();
  const { members, isLoading: membersLoading } = useGymMembers();
  const { classes, isLoading: classesLoading } = useFitnessClasses();
  const { settings, isLoading: settingsLoading } = useGymSettings();
  const { toast } = useToast();
  const navigate = useNavigate();

  const activeMembersCount = members.filter(member => member.membership_status === 'active').length;
  const totalMembersCount = members.length;
  const totalClassesCount = classes.filter(cls => cls.status === 'scheduled').length;

  // Fetch unread messages count with real-time updates
  const { data: unreadMessagesCount = 0, refetch: refetchMessages } = useQuery({
    queryKey: ['unread-messages-count'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('contact_messages')
        .select('id', { count: 'exact' })
        .eq('is_read', false);
      
      if (error) {
        console.error('Error fetching unread messages:', error);
        return 0;
      }
      
      return data?.length || 0;
    },
    refetchInterval: 30000, // Refetch every 30 seconds
  });

  // Add real-time subscription for new messages
  React.useEffect(() => {
    const channel = supabase
      .channel('contact_messages_changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'contact_messages'
        },
        (payload) => {
          console.log('New contact message received:', payload);
          refetchMessages();
          toast({
            title: "New Message Received",
            description: "A new contact message has been received.",
          });
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'contact_messages'
        },
        (payload) => {
          console.log('Contact message updated:', payload);
          refetchMessages();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [refetchMessages, toast]);

  // Calculate monthly revenue from active members using dynamic pricing
  const calculateMonthlyRevenue = () => {
    if (settingsLoading || !settings) return 0;
    
    return members
      .filter(member => member.membership_status === 'active')
      .reduce((total, member) => {
        const price = settings.membershipPrices[member.membership_plan as keyof typeof settings.membershipPrices] || 0;
        return total + price;
      }, 0);
  };

  const monthlyRevenue = calculateMonthlyRevenue();

  const stats = [
    {
      title: "Total Members",
      value: membersLoading ? "..." : totalMembersCount.toString(),
      icon: Users,
      change: "+12% from last month",
      changeColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Active Memberships",
      value: membersLoading ? "..." : activeMembersCount.toString(),
      icon: TrendingUp,
      change: "+8% from last month",
      changeColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Scheduled Classes",
      value: classesLoading ? "..." : totalClassesCount.toString(),
      icon: Calendar,
      change: "+3 from last week",
      changeColor: "text-green-600 dark:text-green-400"
    },
    {
      title: "Monthly Revenue",
      value: settingsLoading ? "..." : `$${monthlyRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      change: "+15% from last month",
      changeColor: "text-green-600 dark:text-green-400"
    }
  ];

  const quickActions = [
    {
      title: "Add Member",
      description: "Register new gym member",
      icon: UserPlus,
      action: () => navigate('/admin/members'),
      color: "bg-blue-500 hover:bg-blue-600"
    },
    {
      title: "Schedule Class",
      description: "Add new fitness classes",
      icon: Calendar,
      action: () => navigate('/schedule-class'),
      color: "bg-green-500 hover:bg-green-600"
    },
    {
      title: "Analytics",
      description: "View reports and insights",
      icon: BarChart3,
      action: () => navigate('/admin/analytics'),
      color: "bg-purple-500 hover:bg-purple-600"
    },
    {
      title: "Settings",
      description: "Configure gym settings",
      icon: Settings,
      action: () => navigate('/admin/settings'),
      color: "bg-gray-500 hover:bg-gray-600"
    }
  ];

  const recentActivities = [
    {
      title: "New member registration",
      description: "John Doe joined with Premium Plan",
      time: "2 hours ago",
      color: "bg-green-500"
    },
    {
      title: "Class booking",
      description: "Morning HIIT - Sarah Smith",
      time: "4 hours ago", 
      color: "bg-blue-500"
    },
    {
      title: "Payment received",
      description: "Premium Plan - Mike Johnson",
      time: "1 day ago",
      color: "bg-purple-500"
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-6 md:space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-col space-y-4 lg:flex-row lg:justify-between lg:items-start lg:space-y-0">
          <div className="space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              Welcome back, {userProfile?.full_name || 'Admin'}!
            </h1>
            <p className="text-muted-foreground text-sm md:text-base">
              Here's what's happening at {settingsLoading ? 'your gym' : settings.gymName} today
            </p>
          </div>
          <Button 
            variant="outline" 
            className="gap-2 w-full lg:w-auto relative" 
            onClick={() => navigate('/admin/notifications')}
          >
            <Bell className="h-3 w-3 md:h-4 md:w-4" />
            <span className="lg:inline">Notifications</span>
            {unreadMessagesCount > 0 && (
              <div className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                {unreadMessagesCount > 99 ? '99+' : unreadMessagesCount}
              </div>
            )}
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-3 md:p-6">
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs md:text-sm font-medium text-muted-foreground truncate">
                      {stat.title}
                    </p>
                    <p className="text-lg md:text-2xl font-bold truncate">{stat.value}</p>
                    <p className={`text-xs ${stat.changeColor} truncate hidden md:block`}>
                      {stat.change}
                    </p>
                  </div>
                  <div className="h-4 w-4 md:h-6 md:w-6 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 ml-2">
                    <stat.icon className="h-2 w-2 md:h-3 md:w-3 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          
          {/* Quick Actions */}
          <div>
            <Card>
              <CardHeader className="pb-3 md:pb-6">
                <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                  <Activity className="h-3 w-3 md:h-4 md:w-4" />
                  Quick Actions
                </CardTitle>
                <CardDescription className="text-sm">
                  Frequently used admin functions
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      className="h-auto p-3 md:p-4 flex flex-col items-start gap-2 hover:shadow-md transition-shadow"
                      onClick={action.action}
                    >
                      <div className="flex items-center gap-2 w-full">
                        <div className={`p-1 md:p-1.5 rounded-md ${action.color} flex-shrink-0`}>
                          <action.icon className="h-2 w-2 md:h-3 md:w-3 text-white" />
                        </div>
                        <div className="flex-1 text-left min-w-0">
                          <p className="font-medium text-sm md:text-base truncate">{action.title}</p>
                          <p className="text-xs text-muted-foreground truncate">{action.description}</p>
                        </div>
                      </div>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <div>
            <Card>
              <CardHeader className="pb-3 md:pb-6">
                <CardTitle className="text-lg md:text-xl">Recent Activity</CardTitle>
                <CardDescription className="text-sm">Latest gym updates</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 md:space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full ${activity.color} mt-2 flex-shrink-0`}></div>
                      <div className="space-y-1 flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{activity.title}</p>
                        <p className="text-xs text-muted-foreground truncate">{activity.description}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Performance Overview */}
        <Card>
          <CardHeader className="pb-3 md:pb-6">
            <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
              <BarChart3 className="h-3 w-3 md:h-4 md:w-4" />
              Performance Overview
            </CardTitle>
            <CardDescription className="text-sm">Key metrics at a glance</CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Member Growth</span>
                  <span className="text-sm font-bold">{totalMembersCount > 0 ? Math.round((activeMembersCount / totalMembersCount) * 100) : 0}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${totalMembersCount > 0 ? (activeMembersCount / totalMembersCount) * 100 : 0}%` }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Classes Scheduled</span>
                  <span className="text-sm font-bold">{totalClassesCount}</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Revenue Target</span>
                  <span className="text-sm font-bold">92%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;


import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useUserProfile } from '@/hooks/useUserProfile';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import { Calendar, CreditCard, User, Activity, Clock, Star } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PaymentHistoryDialog } from '@/components/PaymentHistoryDialog';
import { EditProfileDialog } from '@/components/EditProfileDialog';

const MemberDashboard = () => {
  const { user } = useAuth();
  const { data: userProfile, isLoading } = useUserProfile();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const [paymentHistoryOpen, setPaymentHistoryOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
      case 'expired': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const formatPlanName = (plan: string) => {
    return plan.charAt(0).toUpperCase() + plan.slice(1) + ' Plan';
  };

  const handleBrowseClasses = () => {
    navigate('/classes');
    toast({
      title: "Browse Classes",
      description: "Redirected to available classes page",
    });
  };

  const handleViewPaymentHistory = () => {
    setPaymentHistoryOpen(true);
  };

  const handleRenewMembership = () => {
    navigate('/membership');
    toast({
      title: "Renew Membership",
      description: "Redirecting to membership renewal...",
    });
  };

  const handleUpgradePlan = () => {
    navigate('/membership');
    toast({
      title: "Upgrade Plan",
      description: "Explore our premium membership options",
    });
  };

  const handleEditProfile = () => {
    setEditProfileOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      <Header />
      
      <div className="container mx-auto px-4 pt-20 md:pt-24 pb-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col justify-between items-start mb-6 md:mb-8 space-y-4">
            <div>
              <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                Welcome back, {userProfile?.full_name || 'Member'}!
              </h1>
              <p className="text-muted-foreground mt-2 text-sm md:text-lg">
                Manage your membership and track your fitness journey
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs md:text-sm font-medium text-blue-700 dark:text-blue-300">Days Active</p>
                    <p className="text-xl md:text-3xl font-bold text-blue-900 dark:text-blue-100">
                      {userProfile?.membership_start_date 
                        ? Math.floor((new Date().getTime() - new Date(userProfile.membership_start_date).getTime()) / (1000 * 60 * 60 * 24))
                        : 0
                      }
                    </p>
                  </div>
                  <Activity className="h-6 w-6 md:h-8 md:w-8 text-blue-600 flex-shrink-0" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs md:text-sm font-medium text-green-700 dark:text-green-300">Classes Booked</p>
                    <p className="text-xl md:text-3xl font-bold text-green-900 dark:text-green-100">0</p>
                  </div>
                  <Calendar className="h-6 w-6 md:h-8 md:w-8 text-green-600 flex-shrink-0" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
              <CardContent className="p-4 md:p-6">
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs md:text-sm font-medium text-purple-700 dark:text-purple-300">Workout Hours</p>
                    <p className="text-xl md:text-3xl font-bold text-purple-900 dark:text-purple-100">0</p>
                  </div>
                  <Clock className="h-6 w-6 md:h-8 md:w-8 text-purple-600 flex-shrink-0" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Membership Status Card */}
          <Card className="mb-6 md:mb-8 bg-gradient-to-r from-card to-muted/20 border-2 border-primary/20">
            <CardHeader className="pb-3 md:pb-6">
              <CardTitle className="flex flex-col sm:flex-row sm:items-center justify-between text-lg md:text-2xl gap-2">
                <span className="flex items-center gap-2">
                  <Star className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                  Membership Status
                </span>
                <Badge className={getStatusColor(userProfile?.membership_status || 'inactive')}>
                  {userProfile?.membership_status || 'Inactive'}
                </Badge>
              </CardTitle>
              <CardDescription className="text-sm md:text-base">
                Your current membership plan and status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground flex items-center gap-2 text-sm md:text-base">
                    <User className="h-3 w-3 md:h-4 md:w-4" />
                    Plan
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {userProfile?.membership_plan ? formatPlanName(userProfile.membership_plan) : 'No active plan'}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground flex items-center gap-2 text-sm md:text-base">
                    <Calendar className="h-3 w-3 md:h-4 md:w-4" />
                    Start Date
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {userProfile?.membership_start_date 
                      ? new Date(userProfile.membership_start_date).toLocaleDateString()
                      : 'N/A'
                    }
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground flex items-center gap-2 text-sm md:text-base">
                    <Clock className="h-3 w-3 md:h-4 md:w-4" />
                    Expiry Date
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {userProfile?.membership_end_date 
                      ? new Date(userProfile.membership_end_date).toLocaleDateString()
                      : 'N/A'
                    }
                  </p>
                </div>
              </div>
              <div className="mt-4 md:mt-6 flex flex-col sm:flex-row gap-3 md:gap-4">
                <Button 
                  onClick={handleRenewMembership}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground w-full sm:w-auto"
                >
                  Renew Membership
                </Button>
                <Button 
                  onClick={handleUpgradePlan}
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full sm:w-auto"
                >
                  Upgrade Plan
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader className="pb-3 md:pb-4">
                <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                  <Calendar className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  Upcoming Classes
                </CardTitle>
                <CardDescription className="text-sm">Your booked fitness classes</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-3 md:mb-4 text-sm">No upcoming classes booked</p>
                <Button 
                  onClick={handleBrowseClasses}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground w-full"
                >
                  Browse Classes
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardHeader className="pb-3 md:pb-4">
                <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                  <CreditCard className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  Payment History
                </CardTitle>
                <CardDescription className="text-sm">View your transaction history</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-3 md:mb-4 text-sm">View your complete payment history</p>
                <Button 
                  onClick={handleViewPaymentHistory}
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full"
                >
                  View History
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Profile Section */}
          <Card className="hover:shadow-lg transition-shadow duration-200">
            <CardHeader className="pb-3 md:pb-4">
              <CardTitle className="flex items-center gap-2 text-lg md:text-xl">
                <User className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                Profile Information
              </CardTitle>
              <CardDescription className="text-sm">Manage your personal information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground text-sm md:text-base">Email</h3>
                  <p className="text-muted-foreground text-sm break-all">{user?.email}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground text-sm md:text-base">Phone</h3>
                  <p className="text-muted-foreground text-sm">{userProfile?.phone || 'Not provided'}</p>
                </div>
              </div>
              <div className="mt-4 md:mt-6">
                <Button 
                  onClick={handleEditProfile}
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground w-full sm:w-auto"
                >
                  Edit Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
      
      {/* Dialogs */}
      <PaymentHistoryDialog 
        open={paymentHistoryOpen} 
        onOpenChange={setPaymentHistoryOpen} 
      />
      <EditProfileDialog 
        open={editProfileOpen} 
        onOpenChange={setEditProfileOpen} 
      />
    </div>
  );
};

export default MemberDashboard;

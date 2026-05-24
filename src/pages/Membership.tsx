
import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MembershipPlans from '@/components/MembershipPlans';
import { useAuth } from '@/contexts/AuthContext';
import { useUserProfile } from '@/hooks/useUserProfile';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, User, AlertTriangle, Calendar, RefreshCw } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

const Membership = () => {
  const { user } = useAuth();
  const { data: userProfile, isLoading, refreshProfile } = useUserProfile();
  const { toast } = useToast();

  const getDaysUntilExpiry = (endDate: string) => {
    if (!endDate) return null;
    const now = new Date();
    const expiry = new Date(endDate);
    const diffTime = expiry.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getMembershipStatusInfo = (profile: any) => {
    if (!profile.membership_end_date) return null;
    
    const now = new Date();
    const expiry = new Date(profile.membership_end_date);
    const diffTime = expiry.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return {
        type: 'expired',
        message: `Your membership expired ${Math.abs(diffDays)} days ago`,
        color: 'destructive'
      };
    } else if (diffDays <= 7) {
      return {
        type: 'expiring',
        message: `Your membership expires in ${diffDays} days`,
        color: 'warning'
      };
    } else if (diffDays <= 30) {
      return {
        type: 'upcoming',
        message: `Your membership expires in ${diffDays} days`,
        color: 'info'
      };
    }
    
    return null;
  };

  const handleRefreshProfile = () => {
    refreshProfile();
    toast({
      title: "Profile Refreshed",
      description: "Your membership information has been updated.",
    });
  };

  // Improved plan detection logic
  const getDisplayPlanName = (profile: any) => {
    if (!profile?.membership_plan) return 'No Plan';
    
    console.log('Profile data for plan detection:', {
      membership_plan: profile.membership_plan,
      phone: profile.phone,
      user_id: profile.user_id
    });
    
    // Check phone markers for precise plan identification
    if (profile.phone) {
      const phone = profile.phone.toString().toLowerCase();
      if (phone.includes('_premium') || phone === '_premium') {
        console.log('Detected Premium plan from phone marker');
        return 'Premium';
      } else if (phone.includes('_standard') || phone === '_standard') {
        console.log('Detected Standard plan from phone marker');
        return 'Standard';
      } else if (phone.includes('_family') || phone === '_family') {
        console.log('Detected Family plan from phone marker');
        return 'Family';
      }
    }
    
    // Fallback to membership_plan mapping
    const planMap: { [key: string]: string } = {
      'basic': 'Basic',
      'premium': 'Standard',
      'family': 'Family'
    };
    
    const displayName = planMap[profile.membership_plan] || 'No Plan';
    console.log('Using fallback plan mapping:', displayName);
    
    return displayName;
  };

  if (user && userProfile) {
    const statusInfo = getMembershipStatusInfo(userProfile);
    const displayPlanName = getDisplayPlanName(userProfile);
    
    console.log('Final display plan name:', displayPlanName);
    console.log('User profile:', userProfile);
    
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20">
          <div className="container mx-auto px-4 py-16">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                Your Membership
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Manage your current membership and explore upgrade options
              </p>
            </div>

            {/* Membership Alerts */}
            {statusInfo && (
              <div className="max-w-4xl mx-auto mb-8">
                <Alert className={
                  statusInfo.type === 'expired' ? 'border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950' :
                  statusInfo.type === 'expiring' ? 'border-orange-200 bg-orange-50 dark:border-orange-900 dark:bg-orange-950' :
                  'border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950'
                }>
                  {statusInfo.type === 'expired' ? <AlertTriangle className="h-4 w-4 text-red-600" /> :
                   statusInfo.type === 'expiring' ? <Calendar className="h-4 w-4 text-orange-600" /> :
                   <Clock className="h-4 w-4 text-blue-600" />}
                  <AlertDescription className={
                    statusInfo.type === 'expired' ? 'text-red-800 dark:text-red-200' :
                    statusInfo.type === 'expiring' ? 'text-orange-800 dark:text-orange-200' :
                    'text-blue-800 dark:text-blue-200'
                  }>
                    <strong>{statusInfo.message}</strong>
                    {statusInfo.type !== 'upcoming' && (
                      <span className="ml-2">Please renew your membership to continue enjoying our services.</span>
                    )}
                  </AlertDescription>
                </Alert>
              </div>
            )}

            {/* Current Membership Status */}
            <div className="max-w-4xl mx-auto mb-12">
              <Card className="border-2 border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      Current Membership
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleRefreshProfile}
                      disabled={isLoading}
                      className="flex items-center gap-2"
                    >
                      <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                      Refresh
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-4 gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Plan</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="default" className="capitalize">
                          {displayPlanName}
                        </Badge>
                        <Badge 
                          variant={
                            userProfile.membership_status === 'active' ? 'default' : 
                            userProfile.membership_status === 'expired' ? 'destructive' : 'secondary'
                          }
                          className="capitalize"
                        >
                          {userProfile.membership_status || 'inactive'}
                        </Badge>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Member Since</p>
                      <p className="font-medium flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {userProfile.membership_start_date 
                          ? new Date(userProfile.membership_start_date).toLocaleDateString() 
                          : 'Not started'
                        }
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Expires On</p>
                      <p className={`font-medium flex items-center gap-2 ${
                        statusInfo?.type === 'expired' ? 'text-red-600' :
                        statusInfo?.type === 'expiring' ? 'text-orange-600' : ''
                      }`}>
                        <Calendar className="h-4 w-4" />
                        {userProfile.membership_end_date 
                          ? new Date(userProfile.membership_end_date).toLocaleDateString() 
                          : 'No end date'
                        }
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Member</p>
                      <p className="font-medium flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {userProfile.full_name}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
        <MembershipPlans showCurrentPlan={displayPlanName} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <MembershipPlans />
      <Footer />
    </div>
  );
};

export default Membership;

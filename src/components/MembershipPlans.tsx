import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Check, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useUserProfile } from '@/hooks/useUserProfile';

interface MembershipPlansProps {
  showCurrentPlan?: string;
}

const MembershipPlans = ({ showCurrentPlan }: MembershipPlansProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const { refreshProfile } = useUserProfile();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);

  const plans = [
    {
      name: "Basic",
      price: 2000,
      period: "month",
      popular: false,
      features: [
        "Gym floor access only",
        "Basic equipment access",
        "Mobile app access",
        "Standard gym hours (6 AM - 10 PM)"
      ],
      description: "Perfect for beginners",
      durations: ["Monthly", "Quarterly"],
      targetAudience: "Beginners or casual users"
    },
    {
      name: "Standard",
      price: 3500,
      period: "month",
      popular: true,
      features: [
        "Gym floor access",
        "Group classes (Zumba, Yoga)",
        "Limited guest passes (2/month)",
        "1 personal training session/month",
        "Extended gym hours"
      ],
      description: "Great balance of gym access and group fitness",
      durations: ["Monthly", "Quarterly", "Half-yearly", "Yearly"],
      targetAudience: "Regular fitness enthusiasts"
    },
    {
      name: "Premium",
      price: 4500,
      period: "month",
      popular: false,
      features: [
        "All-access (gym, classes, sauna)",
        "Unlimited group classes",
        "2-4 personal training sessions/month",
        "Unlimited guest passes",
        "Free premium lockers",
        "24/7 gym access",
        "Free protein shake (1/day)"
      ],
      description: "Complete fitness experience",
      durations: ["Monthly", "Quarterly", "Yearly"],
      targetAudience: "Serious fitness enthusiasts"
    },
    {
      name: "Family",
      price: 5600,
      period: "month",
      popular: false,
      features: [
        "Access for 2+ family members",
        "All Premium benefits included",
        "Kids zone access",
        "Family fitness classes",
        "Swimming pool access",
        "Family locker room access"
      ],
      description: "Perfect for couples and families",
      durations: ["Monthly", "Yearly"],
      targetAudience: "Families and couples"
    }
  ];

  const formatNepaliCurrency = (amount: number) => {
    return `₨ ${amount.toLocaleString()}`;
  };

  const handleJoinNow = async (planName: string) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to select a membership plan",
        variant: "destructive",
      });
      navigate('/login');
      return;
    }

    setIsProcessing(true);
    
    try {
      toast({
        title: "Plan Selected",
        description: `${planName} plan selected. Redirecting to payment...`,
      });
      
      setTimeout(() => {
        navigate(`/payment?plan=${planName}`);
        setIsProcessing(false);
      }, 1000);
    } catch (error) {
      console.error('Error selecting plan:', error);
      toast({
        title: "Error",
        description: "Failed to select plan. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  const handleUpgrade = async (planName: string) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to upgrade your membership",
        variant: "destructive",
      });
      navigate('/login');
      return;
    }

    setIsProcessing(true);
    
    try {
      toast({
        title: "Redirecting to Payment",
        description: `Upgrading to ${planName} plan. Please complete payment to confirm.`,
      });
      
      setTimeout(() => {
        navigate(`/payment?plan=${planName}&upgrade=true`);
        setIsProcessing(false);
      }, 1000);
    } catch (error) {
      console.error('Error upgrading membership:', error);
      toast({
        title: "Error",
        description: "Failed to start upgrade process. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  const handleRenewMembership = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to renew your membership",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    
    try {
      toast({
        title: "Redirecting to Payment",
        description: "Please complete payment to renew your membership.",
      });
      
      setTimeout(() => {
        navigate(`/payment?plan=${showCurrentPlan}&renew=true`);
        setIsProcessing(false);
      }, 1000);
    } catch (error) {
      console.error('Error starting renewal:', error);
      toast({
        title: "Error",
        description: "Failed to start renewal process. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  const handleCancelMembership = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to cancel your membership",
        variant: "destructive",
      });
      return;
    }

    setIsCancelling(true);
    
    try {
      const now = new Date();
      
      const { error } = await supabase
        .from('gym_members')
        .update({
          membership_status: 'inactive',
          membership_end_date: now.toISOString(),
          updated_at: now.toISOString()
        })
        .eq('user_id', user.id);

      if (error) {
        throw error;
      }

      await refreshProfile();
      
      toast({
        title: "Membership Cancelled",
        description: "Your membership has been cancelled successfully.",
      });

    } catch (error: any) {
      console.error('Error cancelling membership:', error);
      toast({
        title: "Cancellation Failed",
        description: error.message || "Failed to cancel membership. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsCancelling(false);
    }
  };

  const isCurrentPlan = (planName: string) => {
    return showCurrentPlan?.toLowerCase() === planName.toLowerCase();
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        {!showCurrentPlan && (
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Membership Plans
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the perfect plan to reach your fitness goals. All memberships include access to our state-of-the-art facilities.
            </p>
          </div>
        )}

        {showCurrentPlan && (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Manage Your Membership
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
              Renew, upgrade, or manage your current membership plan
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Button
                onClick={handleRenewMembership}
                disabled={isProcessing}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                {isProcessing ? 'Processing...' : 'Renew Current Plan'}
              </Button>
              
              <Button
                onClick={handleCancelMembership}
                disabled={isCancelling}
                variant="destructive"
                className="flex items-center gap-2"
              >
                <X className="w-4 h-4" />
                {isCancelling ? 'Cancelling...' : 'Cancel Membership'}
              </Button>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative transition-all duration-500 hover:shadow-xl hover:-translate-y-2 group flex flex-col ${
                plan.popular 
                  ? 'border-orange-500 border-2 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 shadow-lg scale-105' 
                  : isCurrentPlan(plan.name)
                  ? 'border-green-500 border-2 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 shadow-lg'
                  : 'border-border hover:border-orange-300 bg-card shadow-md hover:shadow-lg'
              } overflow-hidden animate-fade-in`}
              style={{ 
                animationDelay: `${index * 100}ms`
              }}
            >
              {plan.popular && !isCurrentPlan(plan.name) && (
                <div className="absolute top-0 left-0 right-0 z-10">
                  <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-4 py-2 text-center">
                    <span className="text-xs font-bold tracking-wider">
                      MOST POPULAR
                    </span>
                  </div>
                </div>
              )}

              {isCurrentPlan(plan.name) && (
                <div className="absolute top-0 left-0 right-0 z-10">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 text-white px-4 py-2 text-center">
                    <span className="text-xs font-bold tracking-wider">
                      CURRENT PLAN
                    </span>
                  </div>
                </div>
              )}

              <CardHeader className={`text-center ${plan.popular || isCurrentPlan(plan.name) ? 'pt-12' : 'pt-6'} pb-4`}>
                <CardTitle className="text-xl font-bold text-card-foreground mb-2">
                  {plan.name}
                </CardTitle>
                <p className="text-sm text-muted-foreground mb-3">
                  {plan.description}
                </p>
                <div className="mb-3">
                  <span className="text-3xl font-bold text-card-foreground">
                    {formatNepaliCurrency(plan.price)}
                  </span>
                  <span className="text-muted-foreground">
                    /{plan.period}
                  </span>
                </div>
                <div className="text-xs text-orange-600 font-medium bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded-full inline-block">
                  {plan.targetAudience}
                </div>
              </CardHeader>

              <CardContent className="pt-0 flex flex-col flex-grow">
                <ul className="space-y-2 mb-6 flex-grow">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="w-4 h-4 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto space-y-2">
                  {isCurrentPlan(plan.name) ? (
                    <Button 
                      disabled
                      className="w-full py-2 text-sm font-semibold bg-green-500 text-white cursor-not-allowed"
                    >
                      Current Plan
                    </Button>
                  ) : showCurrentPlan ? (
                    <Button 
                      onClick={() => handleUpgrade(plan.name)}
                      disabled={isProcessing}
                      className="w-full py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 bg-orange-500 hover:bg-orange-600 text-white"
                    >
                      {isProcessing ? 'Processing...' : `Switch to ${plan.name}`}
                    </Button>
                  ) : (
                    <Button 
                      onClick={() => handleJoinNow(plan.name)}
                      disabled={isProcessing}
                      className={`w-full py-2 text-sm font-semibold transition-all duration-300 hover:scale-105 ${
                        plan.popular
                          ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-md'
                          : 'bg-primary hover:bg-primary/90 text-primary-foreground'
                      }`}
                    >
                      {isProcessing ? 'Processing...' : 'Join Now'}
                    </Button>
                  )}

                  <p className="text-center text-xs text-muted-foreground">
                    30-day membership • Cancel anytime
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in">
          <Card className="p-6 shadow-lg max-w-4xl mx-auto bg-card border-border">
            <h3 className="text-xl font-bold text-card-foreground mb-4">
              Why Choose FitZone?
            </h3>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-orange-500 text-2xl font-bold mb-1">24/7</div>
                <p className="text-muted-foreground text-sm">Access Available</p>
              </div>
              <div className="text-center">
                <div className="text-orange-500 text-2xl font-bold mb-1">50+</div>
                <p className="text-muted-foreground text-sm">Group Classes Weekly</p>
              </div>
              <div className="text-center">
                <div className="text-orange-500 text-2xl font-bold mb-1">15</div>
                <p className="text-muted-foreground text-sm">Certified Trainers</p>
              </div>
              <div className="text-center">
                <div className="text-orange-500 text-2xl font-bold mb-1">500+</div>
                <p className="text-muted-foreground text-sm">Happy Members</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default MembershipPlans;

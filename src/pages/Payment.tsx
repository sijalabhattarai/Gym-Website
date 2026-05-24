import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useUserProfile } from '@/hooks/useUserProfile';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle, CreditCard, Smartphone, Check, Loader2, Shield } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Payment = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: userProfile, refreshProfile } = useUserProfile();
  const { toast } = useToast();
  
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  
  // Card form states
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');

  const planFromUrl = searchParams.get('plan') || 'Basic';
  const isUpgrade = searchParams.get('upgrade') === 'true';
  const isRenewal = searchParams.get('renew') === 'true';
  
  const membershipPlans = {
    Basic: { price: 2000, period: 'month', popular: false },
    Standard: { price: 3500, period: 'month', popular: true },
    Premium: { price: 4500, period: 'month', popular: false },
    Family: { price: 5600, period: 'month', popular: false }
  };

  const selectedPlan = membershipPlans[planFromUrl as keyof typeof membershipPlans] || membershipPlans.Basic;

  const formatNepaliCurrency = (amount: number) => {
    return `₨ ${amount.toLocaleString()}`;
  };

  // Fixed plan mapping - Standard and Premium both map to 'premium' in database
  const getPlanForDatabase = (planName: string): 'basic' | 'premium' | 'family' => {
    const planMap: { [key: string]: 'basic' | 'premium' | 'family' } = {
      'Basic': 'basic',
      'Standard': 'premium',
      'Premium': 'premium',
      'Family': 'family'
    };
    return planMap[planName] || 'basic';
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
  }, [user, navigate]);

  const calculateNewEndDate = (isRenewal: boolean = false) => {
    let baseDate: Date;
    
    if (isRenewal && userProfile?.membership_end_date) {
      // For renewals, extend from current end date if it's in the future
      const currentEndDate = new Date(userProfile.membership_end_date);
      const now = new Date();
      baseDate = currentEndDate > now ? currentEndDate : now;
    } else {
      // For new memberships or upgrades, start from now
      baseDate = new Date();
    }
    
    const newEndDate = new Date(baseDate);
    newEndDate.setMonth(newEndDate.getMonth() + 1); // Add 1 month
    
    return newEndDate.toISOString();
  };

  const handlePayment = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to complete payment",
        variant: "destructive",
      });
      return;
    }

    // Basic form validation for card payment
    if (selectedPaymentMethod === 'card') {
      if (!cardNumber.trim() || !expiryDate.trim() || !cvv.trim()) {
        toast({
          title: "Payment Information Required",
          description: "Please fill in all card details",
          variant: "destructive",
        });
        return;
      }
    }

    setIsLoading(true);

    try {
      console.log('Starting payment process for user:', user.id);
      console.log('Plan:', planFromUrl, 'Is upgrade:', isUpgrade, 'Is renewal:', isRenewal);

      // Get current user profile
      const { data: currentProfile, error: profileError } = await supabase
        .from('gym_members')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      if (profileError) {
        console.error('Error fetching profile:', profileError);
      }

      console.log('Current profile:', currentProfile);

      const newEndDate = calculateNewEndDate(isRenewal);
      console.log('New end date calculated:', newEndDate);

      let memberId = currentProfile?.id;

      // Handle membership logic
      if (currentProfile) {
        console.log('Updating existing profile...');
        
        const planForDb = getPlanForDatabase(planFromUrl);
        let updateData: any = {
          membership_plan: planForDb,
          membership_status: 'active',
          membership_end_date: newEndDate,
          updated_at: new Date().toISOString()
        };

        // Only update start date for new memberships, not renewals or upgrades
        if (!isRenewal && !isUpgrade) {
          updateData.membership_start_date = new Date().toISOString();
        }

        // Handle plan markers for Standard vs Premium distinction
        if (planFromUrl === 'Premium') {
          updateData.phone = '_premium';
        } else if (planFromUrl === 'Standard') {
          updateData.phone = '_standard';
        } else if (planFromUrl === 'Family') {
          updateData.phone = '_family';
        } else if (planFromUrl === 'Basic') {
          updateData.phone = null;
        }

        const { error: updateError } = await supabase
          .from('gym_members')
          .update(updateData)
          .eq('user_id', user.id);

        if (updateError) {
          console.error('Update error:', updateError);
          throw new Error(`Failed to update membership: ${updateError.message}`);
        }
      } else {
        console.log('Creating new profile...');
        const planForDb = getPlanForDatabase(planFromUrl);
        const memberData = {
          user_id: user.id,
          email: user.email || '',
          full_name: user.email?.split('@')[0] || 'Member',
          role: 'member' as const,
          membership_plan: planForDb,
          membership_status: 'active' as const,
          membership_start_date: new Date().toISOString(),
          membership_end_date: newEndDate,
          phone: planFromUrl === 'Premium' ? '_premium' : 
                 planFromUrl === 'Standard' ? '_standard' :
                 planFromUrl === 'Family' ? '_family' : null,
          updated_at: new Date().toISOString()
        };

        const { data: newMember, error: insertError } = await supabase
          .from('gym_members')
          .insert(memberData)
          .select()
          .single();

        if (insertError) {
          console.error('Insert error:', insertError);
          throw new Error(`Failed to create membership: ${insertError.message}`);
        }

        memberId = newMember.id;
      }

      console.log('Member profile updated successfully');

      // Record payment
      if (memberId) {
        let paymentDescription = '';
        if (isRenewal) {
          paymentDescription = `${planFromUrl} membership renewal`;
        } else if (isUpgrade) {
          paymentDescription = `Membership upgrade to ${planFromUrl} plan`;
        } else {
          paymentDescription = `${planFromUrl} membership payment`;
        }

        const { error: paymentError } = await supabase
          .from('payments')
          .insert({
            member_id: memberId,
            amount: selectedPlan.price,
            currency: 'NPR',
            payment_method: selectedPaymentMethod,
            status: 'completed',
            description: paymentDescription,
            transaction_id: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
          });

        if (paymentError) {
          console.error('Payment insert error:', paymentError);
          console.log('Membership updated but payment record failed');
        } else {
          console.log('Payment recorded successfully');
        }
      }
      
      // Refresh the profile data
      await refreshProfile();
      
      // Show success state
      setPaymentSuccess(true);
      
      let successMessage = '';
      if (isRenewal) {
        successMessage = `${planFromUrl} membership renewed successfully!`;
      } else if (isUpgrade) {
        successMessage = `Membership successfully upgraded to ${planFromUrl} plan!`;
      } else {
        successMessage = `${planFromUrl} membership activated successfully!`;
      }
        
      toast({
        title: "Payment Successful!",
        description: successMessage,
      });

    } catch (error: any) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Failed",
        description: error.message || "Payment processing failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Authentication Required</h2>
          <p className="text-muted-foreground mb-4">Please sign in to access the payment page.</p>
          <Button onClick={() => navigate('/login')}>Sign In</Button>
        </div>
      </div>
    );
  }

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold text-green-600">Payment Successful!</CardTitle>
            <CardDescription>
              {isRenewal 
                ? `Your ${planFromUrl} membership has been renewed successfully`
                : isUpgrade 
                ? `Your membership has been successfully upgraded to ${planFromUrl} plan`
                : `Your ${planFromUrl} membership has been activated`
              }
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Plan:</span>
                <span className="font-medium">{planFromUrl}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Amount:</span>
                <span className="font-medium">{formatNepaliCurrency(selectedPlan.price)}/{selectedPlan.period}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method:</span>
                <span className="font-medium capitalize">{selectedPaymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="text-green-600 font-medium">Completed</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date:</span>
                <span className="font-medium">{new Date().toLocaleDateString()}</span>
              </div>
              <hr />
              <div className="flex justify-between font-bold">
                <span>Total Paid:</span>
                <span>{formatNepaliCurrency(selectedPlan.price)}</span>
              </div>
            </div>
            
            <div className="text-center text-sm text-muted-foreground mb-4">
              {isRenewal 
                ? 'Your membership has been renewed successfully!'
                : isUpgrade 
                ? 'Your membership has been upgraded successfully!'
                : 'Your membership is now active!'
              }
            </div>
            
            <Button 
              onClick={() => navigate('/membership')} 
              className="w-full"
            >
              View My Membership
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {isRenewal ? 'Renew Membership' : 
               isUpgrade ? 'Upgrade Membership' : 
               'Complete Your Payment'}
            </h1>
            <p className="text-xl text-muted-foreground">
              {isRenewal 
                ? `Renew your ${planFromUrl} plan and continue enjoying our services`
                : isUpgrade 
                ? `Upgrade to ${planFromUrl} plan and unlock premium features`
                : `Secure payment for your ${planFromUrl} membership`
              }
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Payment Form */}
            <Card>
              <CardHeader>
                <CardTitle>Payment Details</CardTitle>
                <CardDescription>
                  Choose your payment method and complete the transaction
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Payment Method Selection */}
                <div className="space-y-4">
                  <h3 className="font-semibold">Payment Method</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div 
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                        selectedPaymentMethod === 'card' ? 'border-orange-500 bg-orange-50' : 'border-gray-200'
                      }`}
                      onClick={() => setSelectedPaymentMethod('card')}
                    >
                      <CreditCard className="w-6 h-6 mb-2" />
                      <p className="font-medium">Credit Card</p>
                      <p className="text-sm text-gray-600">Visa, Mastercard</p>
                    </div>
                    <div 
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                        selectedPaymentMethod === 'bank' ? 'border-orange-500 bg-orange-50' : 'border-gray-200'
                      }`}
                      onClick={() => setSelectedPaymentMethod('bank')}
                    >
                      <Smartphone className="w-6 h-6 mb-2" />
                      <p className="font-medium">Bank Transfer</p>
                      <p className="text-sm text-gray-600">Direct transfer</p>
                    </div>
                  </div>
                </div>

                {/* Card Details Form */}
                {selectedPaymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-foreground">Card Number</label>
                      <Input 
                        type="text" 
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">Expiry Date</label>
                        <Input 
                          type="text" 
                          placeholder="MM/YY"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(e.target.value)}
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2 text-foreground">CVV</label>
                        <Input 
                          type="text" 
                          placeholder="123"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value)}
                          className="w-full"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Bank Transfer Details */}
                {selectedPaymentMethod === 'bank' && (
                  <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Bank Transfer Details</h4>
                      <p className="text-sm text-gray-600 mb-1">Account Name: FitZone Gym</p>
                      <p className="text-sm text-gray-600 mb-1">Account Number: 1234567890</p>
                      <p className="text-sm text-gray-600 mb-1">Bank: Nepal Bank Limited</p>
                      <p className="text-sm text-gray-600">Reference: {user?.email}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
                <CardDescription>
                  Review your membership details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {planFromUrl} Plan
                  </h3>
                  <div className="text-3xl font-bold text-orange-600 mb-2">
                    {formatNepaliCurrency(selectedPlan.price)}
                    <span className="text-lg text-gray-600">/{selectedPlan.period}</span>
                  </div>
                  {(isUpgrade || isRenewal) && userProfile && (
                    <div className="text-sm text-orange-600 font-medium">
                      {isRenewal ? 'Renewing' : 'Upgrading from'} {
                        userProfile.membership_plan === 'premium' && userProfile.phone?.includes('_premium') ? 'Premium' : 
                        userProfile.membership_plan === 'premium' && userProfile.phone?.includes('_standard') ? 'Standard' :
                        userProfile.membership_plan === 'premium' ? 'Standard' :
                        userProfile.membership_plan === 'basic' ? 'Basic' : 'Family'
                      }
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold">Plan Features:</h4>
                  <ul className="space-y-2">
                    {planFromUrl === 'Basic' && (
                      <>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          Gym floor access only
                        </li>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          Basic equipment access
                        </li>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          Mobile app access
                        </li>
                      </>
                    )}
                    {planFromUrl === 'Standard' && (
                      <>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          Gym floor + Group classes
                        </li>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          1 personal training session/month
                        </li>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          Limited guest passes
                        </li>
                      </>
                    )}
                    {planFromUrl === 'Premium' && (
                      <>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          All-access (gym, classes, sauna)
                        </li>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          2-4 personal training sessions/month
                        </li>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          Unlimited guest passes
                        </li>
                      </>
                    )}
                    {planFromUrl === 'Family' && (
                      <>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          Access for 2+ family members
                        </li>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          All Premium benefits included
                        </li>
                        <li className="flex items-center text-sm">
                          <Check className="w-4 h-4 text-green-500 mr-2" />
                          Group training packages
                        </li>
                      </>
                    )}
                  </ul>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>
                      {isRenewal ? 'Renewal Cost:' : 
                       isUpgrade ? 'Upgrade Cost:' : 
                       'Total:'}
                    </span>
                    <span className="text-2xl font-bold text-orange-600">
                      {formatNepaliCurrency(selectedPlan.price)}
                    </span>
                  </div>

                  <Button 
                    onClick={handlePayment}
                    disabled={isLoading}
                    className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white py-3 text-lg font-semibold"
                    size="lg"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        {isRenewal ? 'Processing Renewal...' : 
                         isUpgrade ? 'Processing Upgrade...' : 
                         'Processing Payment...'}
                      </>
                    ) : (
                      `${isRenewal ? 'Renew for' : 
                         isUpgrade ? 'Upgrade for' : 
                         'Pay'} ${formatNepaliCurrency(selectedPlan.price)}`
                    )}
                  </Button>
                </div>

                <div className="text-center text-sm text-gray-500">
                  <Shield className="w-4 h-4 inline mr-1" />
                  Secure payment powered by SSL encryption
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Payment;

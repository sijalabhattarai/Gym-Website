
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Mail } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubscribed(true);
    
    // Reset after 3 seconds
    setTimeout(() => {
      setIsSubscribed(false);
      setEmail('');
    }, 3000);
  };

  return (
    <Card className="bg-gradient-to-r from-orange-500 to-orange-600 border-0 shadow-2xl animate-fade-in">
      <CardContent className="p-8 md:p-12 text-center">
        {isSubscribed ? (
          <div className="animate-scale-in">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Welcome to the Family!</h3>
            <p className="text-orange-100 text-lg">
              You'll receive our latest fitness tips and exclusive offers soon.
            </p>
          </div>
        ) : (
          <>
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <Mail className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Stay Updated with FitZone
            </h3>
            <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto">
              Get exclusive fitness tips, class updates, and special offers delivered to your inbox. 
              Join thousands of fitness enthusiasts!
            </p>
            
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 bg-white border-0 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-white transition-all duration-300"
                />
                <Button 
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-white text-orange-600 hover:bg-gray-100 font-semibold px-8 transition-all duration-300 hover:scale-105"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-orange-600 border-t-transparent rounded-full animate-spin mr-2"></div>
                      Subscribing...
                    </>
                  ) : (
                    'Subscribe'
                  )}
                </Button>
              </div>
            </form>
            
            <p className="text-orange-200 text-sm mt-4">
              No spam, ever. Unsubscribe at any time.
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default Newsletter;


import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useGymSettings } from '@/hooks/useGymSettings';

const Hero = () => {
  const navigate = useNavigate();
  const { settings, isLoading } = useGymSettings();

  const handleStartJourney = () => {
    navigate('/signup');
  };

  const handleViewClasses = () => {
    navigate('/classes');
  };

  if (isLoading) {
    return (
      <section id="home" className="relative min-h-screen flex items-center justify-center bg-gray-900 dark:bg-gray-950">
        <div className="flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
      </section>
    );
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-gray-900 dark:bg-gray-950 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30 dark:opacity-20"
        style={{
          backgroundImage: `url('${settings.homepage.hero.backgroundImage}')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-white">
          {settings.homepage.hero.title.split(' ').slice(0, -2).join(' ')}
          <span className="text-orange-500 block">{settings.homepage.hero.title.split(' ').slice(-2).join(' ')}</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
          {settings.homepage.hero.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            onClick={handleStartJourney}
            className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg"
          >
            {settings.homepage.hero.primaryButtonText}
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            onClick={handleViewClasses}
            className="border-white bg-transparent text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg"
          >
            {settings.homepage.hero.secondaryButtonText}
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

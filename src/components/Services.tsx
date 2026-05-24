
import { Dumbbell, Heart, Users, Clock } from 'lucide-react';
import { useGymSettings } from '@/hooks/useGymSettings';

const iconMap = {
  Dumbbell,
  Heart,
  Users,
  Clock,
};

const Services = () => {
  const { settings, isLoading } = useGymSettings();

  if (isLoading) {
    return (
      <section id="services" className="py-20 bg-gray-50 dark:bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="py-20 bg-gray-50 dark:bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {settings.homepage.services.title}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {settings.homepage.services.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {settings.homepage.services.serviceList.map((service, index) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Dumbbell;
            return (
              <div key={index} className="bg-card p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 text-center border border-border">
                <div className="flex justify-center mb-6">
                  <IconComponent className="w-12 h-12 text-orange-500" />
                </div>
                <h3 className="text-2xl font-bold text-card-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;

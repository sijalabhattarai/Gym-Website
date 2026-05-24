
import { CheckCircle2 } from 'lucide-react';
import { useGymSettings } from '@/hooks/useGymSettings';

const About = () => {
  const { settings, isLoading } = useGymSettings();

  if (isLoading) {
    return (
      <section id="about" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                {settings.homepage.about.title}
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                {settings.homepage.about.description}
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-4">
              {settings.homepage.about.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-orange-500 flex-shrink-0" />
                  <span className="text-lg text-foreground">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="pt-6">
              <a
                href="#contact"
                className="inline-flex items-center px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors duration-200"
              >
                Join Our Community
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Modern gym interior"
                className="rounded-lg shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
            {/* Background decoration */}
            <div className="absolute -top-6 -right-6 w-72 h-72 bg-orange-500/20 rounded-lg -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

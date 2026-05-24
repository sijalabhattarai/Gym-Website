
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CustomChat from '@/components/CustomChat';
import TrainerCard from '@/components/TrainerCard';
import { useTrainers } from '@/hooks/useTrainers';
import { useToast } from '@/hooks/use-toast';
import { useEffect } from 'react';

const Trainers = () => {
  const { trainers, isLoading } = useTrainers();
  const { toast } = useToast();

  // Transform trainers data to match TrainerCard expected format
  const trainersData = trainers.map((trainer, index) => ({
    id: index + 1,
    name: trainer.name,
    specialization: trainer.specialization?.join(' & ') || 'General Training',
    bio: trainer.bio || 'Professional fitness trainer dedicated to helping you achieve your goals.',
    image: trainer.image_url || "/placeholder.svg",
    phone: trainer.phone,
    socialMedia: {
      instagram: "@" + trainer.name.toLowerCase().replace(/\s+/g, ''),
      twitter: "@" + trainer.name.toLowerCase().replace(/\s+/g, ''),
    }
  }));

  useEffect(() => {
    console.log('Trainers data:', trainers);
    console.log('Transformed trainers data:', trainersData);
  }, [trainers]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-20">
          <div className="container mx-auto px-4 py-16">
            <div className="flex justify-center items-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="ml-2 text-muted-foreground">Loading trainers...</span>
            </div>
          </div>
        </div>
        <Footer />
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
              Meet Our Expert Trainers
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our certified trainers are here to help you achieve your fitness goals with personalized guidance and expertise.
            </p>
          </div>
          
          {trainersData.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No trainers available at the moment.</p>
              <p className="text-sm text-muted-foreground mt-2">Check back soon for our amazing team of fitness professionals!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {trainersData.map((trainer) => (
                <TrainerCard key={trainer.id} trainer={trainer} />
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
      <CustomChat />
    </div>
  );
};

export default Trainers;

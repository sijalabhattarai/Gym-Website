
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Instagram, Facebook, Twitter, Mail, Phone } from 'lucide-react';

interface TrainerProps {
  trainer: {
    id: number;
    name: string;
    specialization: string;
    bio: string;
    image: string;
    phone?: string;
    socialMedia: {
      instagram?: string;
      facebook?: string;
      twitter?: string;
    };
  };
}

const TrainerCard = ({ trainer }: TrainerProps) => {
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    console.log('Image failed to load:', trainer.image);
    e.currentTarget.style.display = 'none';
  };

  const handleContactTrainer = () => {
    const subject = `Training Inquiry - ${trainer.name}`;
    const body = `Hi ${trainer.name},\n\nI'm interested in your training services, specifically in ${trainer.specialization}.\n\nCould you please provide more information about your availability and rates?\n\nThank you!\n\nBest regards`;
    const mailtoUrl = `mailto:trainer@fitzone.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-300 bg-card border-border">
      <CardContent className="p-6 text-center">
        <Avatar className="w-32 h-32 mx-auto mb-4">
          <AvatarImage 
            src={trainer.image} 
            alt={trainer.name}
            onError={handleImageError}
          />
          <AvatarFallback className="text-xl font-semibold bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300">
            {getInitials(trainer.name)}
          </AvatarFallback>
        </Avatar>
        
        <h3 className="text-xl font-bold text-card-foreground mb-2">
          {trainer.name}
        </h3>
        
        <p className="text-orange-600 font-semibold mb-3">
          {trainer.specialization}
        </p>
        
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
          {trainer.bio}
        </p>

        {trainer.phone && (
          <div className="flex items-center justify-center gap-2 mb-4 text-sm text-muted-foreground">
            <Phone size={16} className="text-orange-600" />
            <span>{trainer.phone}</span>
          </div>
        )}
        
        <div className="flex justify-center gap-3 mb-4">
          {trainer.socialMedia.instagram && (
            <a
              href={`https://instagram.com/${trainer.socialMedia.instagram.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-orange-500 transition-colors"
            >
              <Instagram size={20} />
            </a>
          )}
          {trainer.socialMedia.facebook && (
            <a
              href={`https://facebook.com/${trainer.socialMedia.facebook}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-orange-500 transition-colors"
            >
              <Facebook size={20} />
            </a>
          )}
          {trainer.socialMedia.twitter && (
            <a
              href={`https://twitter.com/${trainer.socialMedia.twitter.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-orange-500 transition-colors"
            >
              <Twitter size={20} />
            </a>
          )}
        </div>
        
        <Button 
          onClick={handleContactTrainer}
          className="w-full bg-orange-600 hover:bg-orange-700 text-white"
        >
          <Mail className="w-4 h-4 mr-2" />
          Contact Trainer
        </Button>
      </CardContent>
    </Card>
  );
};

export default TrainerCard;


import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CustomChat from '@/components/CustomChat';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Users, MapPin, Dumbbell, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useFitnessClasses } from '@/hooks/useFitnessClasses';

const Classes = () => {
  const { classes } = useFitnessClasses();

  const getIntensityColor = (intensity) => {
    switch (intensity) {
      case 'High': return 'destructive';
      case 'Medium': return 'default';
      case 'Low': return 'secondary';
      default: return 'default';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-20">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Dumbbell className="h-8 w-8 text-primary" />
              <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                Fitness Classes
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join our expert-led fitness classes designed for all levels. From high-intensity workouts to relaxing yoga sessions.
            </p>
          </div>

          <div className="grid gap-6 md:gap-8 max-w-6xl mx-auto">
            {classes.map((fitnessClass) => (
              <Card key={fitnessClass.id} className="transition-all duration-200 hover:shadow-lg">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{fitnessClass.icon}</div>
                      <div>
                        <CardTitle className="text-xl md:text-2xl">
                          {fitnessClass.name}
                        </CardTitle>
                        <CardDescription className="text-base mt-1">
                          {fitnessClass.description}
                        </CardDescription>
                      </div>
                    </div>
                    <Badge variant={getIntensityColor(fitnessClass.intensity)}>
                      {fitnessClass.intensity}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="pt-0 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{fitnessClass.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>Max {fitnessClass.maxParticipants} participants</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{fitnessClass.location}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Schedule</h4>
                    <div className="flex flex-wrap gap-2">
                      {fitnessClass.schedule.map((time, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          <Calendar className="h-3 w-3 mr-1" />
                          {time}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h4 className="font-semibold mb-2">Benefits</h4>
                      <ul className="space-y-1 text-muted-foreground">
                        {fitnessClass.benefits.map((benefit, index) => (
                          <li key={index}>• {benefit}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Equipment</h4>
                      <p className="text-muted-foreground">{fitnessClass.equipment}</p>
                      <div className="mt-2">
                        <span className="text-xs font-medium">Instructor: </span>
                        <span className="text-xs text-muted-foreground">{fitnessClass.instructor}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <Footer />
      <CustomChat />
    </div>
  );
};

export default Classes;

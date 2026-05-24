import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Clock, Users, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const WeeklySchedule = () => {
  const [selectedDay, setSelectedDay] = useState('Monday');
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  const scheduleData = {
    Monday: [
      { time: '6:00 AM', class: 'Morning Yoga', trainer: 'Sarah Johnson', capacity: '15/20', duration: '60 min', level: 'All Levels' },
      { time: '7:30 AM', class: 'HIIT Training', trainer: 'Mike Chen', capacity: '12/15', duration: '45 min', level: 'Intermediate' },
      { time: '12:00 PM', class: 'Lunch Break Cardio', trainer: 'Emma Davis', capacity: '8/12', duration: '30 min', level: 'Beginner' },
      { time: '6:00 PM', class: 'Strength Training', trainer: 'John Smith', capacity: '10/15', duration: '60 min', level: 'Advanced' },
      { time: '7:30 PM', class: 'Pilates', trainer: 'Lisa Wong', capacity: '14/18', duration: '50 min', level: 'All Levels' },
    ],
    Tuesday: [
      { time: '6:00 AM', class: 'Spinning', trainer: 'Alex Rodriguez', capacity: '18/20', duration: '45 min', level: 'Intermediate' },
      { time: '7:30 AM', class: 'CrossFit', trainer: 'Mike Chen', capacity: '10/12', duration: '60 min', level: 'Advanced' },
      { time: '12:00 PM', class: 'Zumba', trainer: 'Maria Garcia', capacity: '15/20', duration: '45 min', level: 'All Levels' },
      { time: '6:00 PM', class: 'Boxing', trainer: 'Tommy Lee', capacity: '8/10', duration: '50 min', level: 'Intermediate' },
      { time: '7:30 PM', class: 'Yoga Flow', trainer: 'Sarah Johnson', capacity: '12/15', duration: '60 min', level: 'Beginner' },
    ],
    Wednesday: [
      { time: '6:00 AM', class: 'Morning Cardio', trainer: 'Emma Davis', capacity: '16/20', duration: '45 min', level: 'All Levels' },
      { time: '7:30 AM', class: 'Functional Training', trainer: 'John Smith', capacity: '11/15', duration: '60 min', level: 'Intermediate' },
      { time: '12:00 PM', class: 'Core & Abs', trainer: 'Lisa Wong', capacity: '14/18', duration: '30 min', level: 'All Levels' },
      { time: '6:00 PM', class: 'HIIT Training', trainer: 'Mike Chen', capacity: '13/15', duration: '45 min', level: 'Advanced' },
      { time: '7:30 PM', class: 'Stretching & Recovery', trainer: 'Sarah Johnson', capacity: '10/12', duration: '45 min', level: 'All Levels' },
    ],
    Thursday: [
      { time: '6:00 AM', class: 'Spinning', trainer: 'Alex Rodriguez', capacity: '19/20', duration: '45 min', level: 'Intermediate' },
      { time: '7:30 AM', class: 'Strength Training', trainer: 'John Smith', capacity: '12/15', duration: '60 min', level: 'Advanced' },
      { time: '12:00 PM', class: 'Dance Fitness', trainer: 'Maria Garcia', capacity: '17/20', duration: '50 min', level: 'Beginner' },
      { time: '6:00 PM', class: 'CrossFit', trainer: 'Mike Chen', capacity: '9/12', duration: '60 min', level: 'Advanced' },
      { time: '7:30 PM', class: 'Pilates', trainer: 'Lisa Wong', capacity: '15/18', duration: '50 min', level: 'All Levels' },
    ],
    Friday: [
      { time: '6:00 AM', class: 'Morning Yoga', trainer: 'Sarah Johnson', capacity: '13/15', duration: '60 min', level: 'All Levels' },
      { time: '7:30 AM', class: 'HIIT Training', trainer: 'Mike Chen', capacity: '14/15', duration: '45 min', level: 'Intermediate' },
      { time: '12:00 PM', class: 'Aqua Fitness', trainer: 'Emma Davis', capacity: '8/10', duration: '45 min', level: 'All Levels' },
      { time: '6:00 PM', class: 'Boxing', trainer: 'Tommy Lee', capacity: '7/10', duration: '50 min', level: 'Intermediate' },
      { time: '7:30 PM', class: 'Weekend Warrior', trainer: 'John Smith', capacity: '11/15', duration: '60 min', level: 'Advanced' },
    ],
    Saturday: [
      { time: '8:00 AM', class: 'Weekend Yoga', trainer: 'Sarah Johnson', capacity: '16/20', duration: '75 min', level: 'All Levels' },
      { time: '9:30 AM', class: 'Family Fitness', trainer: 'Emma Davis', capacity: '12/15', duration: '45 min', level: 'Family' },
      { time: '11:00 AM', class: 'Outdoor Bootcamp', trainer: 'Mike Chen', capacity: '18/20', duration: '60 min', level: 'Intermediate' },
      { time: '2:00 PM', class: 'Swimming Technique', trainer: 'Alex Rodriguez', capacity: '6/8', duration: '60 min', level: 'All Levels' },
      { time: '4:00 PM', class: 'Meditation & Mindfulness', trainer: 'Lisa Wong', capacity: '10/12', duration: '45 min', level: 'All Levels' },
    ],
    Sunday: [
      { time: '9:00 AM', class: 'Sunday Stretch', trainer: 'Sarah Johnson', capacity: '14/15', duration: '60 min', level: 'All Levels' },
      { time: '10:30 AM', class: 'Leisure Swimming', trainer: 'Alex Rodriguez', capacity: '8/10', duration: '60 min', level: 'All Levels' },
      { time: '12:00 PM', class: 'Gentle Pilates', trainer: 'Lisa Wong', capacity: '12/15', duration: '50 min', level: 'Beginner' },
      { time: '2:00 PM', class: 'Recovery Yoga', trainer: 'Sarah Johnson', capacity: '11/12', duration: '75 min', level: 'All Levels' },
      { time: '4:00 PM', class: 'Weekend Wind Down', trainer: 'Emma Davis', capacity: '9/10', duration: '45 min', level: 'All Levels' },
    ],
  };

  const days = Object.keys(scheduleData);

  const handleBookClass = (session: any) => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to book a class.",
        variant: "destructive",
      });
      navigate('/login');
      return;
    }

    // Check if class is full
    const [current, total] = session.capacity.split('/').map(Number);
    if (current >= total) {
      toast({
        title: "Class is full",
        description: `${session.class} at ${session.time} is currently full. Please try another time slot.`,
        variant: "destructive",
      });
      return;
    }

    // Simulate booking
    toast({
      title: "Class booked successfully!",
      description: `You've booked ${session.class} with ${session.trainer} on ${selectedDay} at ${session.time}.`,
    });
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner': return 'text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-950';
      case 'Intermediate': return 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950';
      case 'Advanced': return 'text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-950';
      case 'Family': return 'text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-950';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getCapacityColor = (capacity: string) => {
    const [current, total] = capacity.split('/').map(Number);
    const percentage = (current / total) * 100;
    
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 70) return 'text-orange-500';
    return 'text-green-600';
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Day Selector */}
      <div className="flex flex-wrap gap-2 mb-8 p-1 bg-muted rounded-lg">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
              selectedDay === day
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground hover:bg-background'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      {/* Schedule Grid */}
      <div className="grid gap-4 md:gap-6">
        {scheduleData[selectedDay as keyof typeof scheduleData].map((session, index) => (
          <Card key={index} className="transition-all duration-300 border-border bg-card">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Time & Class Info */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-primary">
                      <Clock className="h-4 w-4" />
                      <span className="font-semibold text-foreground">{session.time}</span>
                    </div>
                    <h3 className="text-lg font-bold text-card-foreground">{session.class}</h3>
                    <p className="text-sm text-muted-foreground">with {session.trainer}</p>
                  </div>

                  {/* Duration & Level */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{session.duration}</span>
                    </div>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(session.level)}`}>
                      {session.level}
                    </span>
                  </div>

                  {/* Capacity */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span className="text-sm">Capacity</span>
                    </div>
                    <span className={`font-medium ${getCapacityColor(session.capacity)}`}>
                      {session.capacity}
                    </span>
                  </div>

                  {/* Book Button */}
                  <div className="flex items-end lg:items-center">
                    <Button 
                      onClick={() => handleBookClass(session)}
                      className="w-full lg:w-auto bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 hover:scale-105 hover:shadow-md"
                      size="sm"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Schedule Info */}
      <Card className="mt-8 bg-muted/30 border-border">
        <CardHeader>
          <CardTitle className="text-card-foreground">Class Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6 text-sm text-muted-foreground">
            <div>
              <h4 className="font-semibold text-card-foreground mb-2">Booking Policy</h4>
              <ul className="space-y-1">
                <li>• Classes can be booked up to 7 days in advance</li>
                <li>• Free cancellation up to 2 hours before class</li>
                <li>• Late arrivals ({'>'}10 min) may lose their spot</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-card-foreground mb-2">What to Bring</h4>
              <ul className="space-y-1">
                <li>• Water bottle and towel</li>
                <li>• Comfortable workout attire</li>
                <li>• Yoga mat (for yoga/pilates classes)</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WeeklySchedule;

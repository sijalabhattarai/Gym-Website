
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const ClassSchedule = () => {
  const navigate = useNavigate();

  const schedule = [
    { time: "6:00 AM", class: "Morning Yoga", instructor: "Sarah Johnson", duration: "60 min" },
    { time: "7:30 AM", class: "HIIT Training", instructor: "Mike Chen", duration: "45 min" },
    { time: "12:00 PM", class: "Lunch Cardio", instructor: "Emma Davis", duration: "30 min" },
    { time: "5:30 PM", class: "Strength & Conditioning", instructor: "Alex Rodriguez", duration: "60 min" },
    { time: "7:00 PM", class: "Zumba Dance", instructor: "Maria Garcia", duration: "50 min" },
    { time: "8:15 PM", class: "Evening Pilates", instructor: "Lisa Thompson", duration: "45 min" }
  ];

  const handleViewFullSchedule = () => {
    navigate('/classes');
  };

  return (
    <section id="classes" className="py-20 bg-white dark:bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Today's Schedule
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join our expert-led classes designed for all fitness levels
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-lg overflow-hidden shadow-lg border border-border">
            {schedule.map((item, index) => (
              <div key={index} className={`flex flex-col md:flex-row items-center justify-between p-6 ${index !== schedule.length - 1 ? 'border-b border-border' : ''} hover:bg-muted transition-colors duration-300`}>
                <div className="text-center md:text-left mb-4 md:mb-0">
                  <div className="text-2xl font-bold text-orange-500 mb-1">{item.time}</div>
                  <div className="text-lg font-semibold text-card-foreground">{item.class}</div>
                  <div className="text-muted-foreground">with {item.instructor}</div>
                </div>
                <div className="text-center">
                  <div className="bg-orange-500 text-white px-4 py-2 rounded-full font-medium">
                    {item.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button 
              onClick={handleViewFullSchedule}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg transition-colors duration-300 font-medium"
            >
              View Full Schedule
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClassSchedule;

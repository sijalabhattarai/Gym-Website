
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, Users, ArrowLeft, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { useFitnessClasses, CreateClassData } from '@/hooks/useFitnessClasses';
import { AdminBackButton } from '@/components/admin/AdminBackButton';

const ScheduleClass = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { createClass, isLoading } = useFitnessClasses();
  
  const [formData, setFormData] = useState<CreateClassData>({
    name: '',
    title: '',
    description: '',
    duration: '60 min',
    intensity: 'Medium' as const,
    maxParticipants: 20,
    max_capacity: 20,
    location: '',
    instructor: '',
    schedule: [],
    benefits: [],
    equipment: '',
    icon: '💪',
  });

  const [newSchedule, setNewSchedule] = useState('');
  const [newBenefit, setNewBenefit] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const success = await createClass({
        ...formData,
        title: formData.name,
        max_capacity: formData.maxParticipants,
      });
      
      if (success) {
        toast({
          title: "Success",
          description: "Class scheduled successfully!",
        });
        
        // Reset form
        setFormData({
          name: '',
          title: '',
          description: '',
          duration: '60 min',
          intensity: 'Medium',
          maxParticipants: 20,
          max_capacity: 20,
          location: '',
          instructor: '',
          schedule: [],
          benefits: [],
          equipment: '',
          icon: '💪',
        });
        setNewSchedule('');
        setNewBenefit('');
      }
    } catch (error) {
      console.error('Error scheduling class:', error);
    }
  };

  const addSchedule = () => {
    if (newSchedule.trim() && !formData.schedule.includes(newSchedule.trim())) {
      setFormData(prev => ({
        ...prev,
        schedule: [...prev.schedule, newSchedule.trim()]
      }));
      setNewSchedule('');
    }
  };

  const removeSchedule = (schedule: string) => {
    setFormData(prev => ({
      ...prev,
      schedule: prev.schedule.filter(s => s !== schedule)
    }));
  };

  const addBenefit = () => {
    if (newBenefit.trim() && !formData.benefits.includes(newBenefit.trim())) {
      setFormData(prev => ({
        ...prev,
        benefits: [...prev.benefits, newBenefit.trim()]
      }));
      setNewBenefit('');
    }
  };

  const removeBenefit = (benefit: string) => {
    setFormData(prev => ({
      ...prev,
      benefits: prev.benefits.filter(b => b !== benefit)
    }));
  };

  // Check if we're in admin context
  const isAdminContext = window.location.pathname.includes('/admin') || window.location.pathname === '/schedule-class';

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted">
      {!isAdminContext && <Header />}
      
      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="max-w-3xl mx-auto">
          {isAdminContext ? (
            <AdminBackButton />
          ) : (
            <Button 
              variant="outline" 
              onClick={() => navigate(-1)}
              className="mb-6"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-6 w-6 text-primary" />
                Schedule New Class
              </CardTitle>
              <CardDescription>
                Create a new fitness class for your members
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Class Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        name: e.target.value,
                        title: e.target.value 
                      })}
                      placeholder="e.g., Morning Yoga, HIIT Training"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="icon">Icon</Label>
                    <Input
                      id="icon"
                      value={formData.icon}
                      onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      placeholder="🔥"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the class activities and requirements"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration *</Label>
                    <Input
                      id="duration"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      placeholder="45 min"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="intensity">Intensity *</Label>
                    <Select 
                      value={formData.intensity} 
                      onValueChange={(value: 'Low' | 'Medium' | 'High') => 
                        setFormData({ ...formData, intensity: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maxCapacity">Max Capacity *</Label>
                    <Input
                      id="maxCapacity"
                      type="number"
                      value={formData.maxParticipants}
                      onChange={(e) => {
                        const value = parseInt(e.target.value) || 0;
                        setFormData({ 
                          ...formData, 
                          maxParticipants: value,
                          max_capacity: value 
                        });
                      }}
                      min="1"
                      max="50"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Studio A, Main Gym"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="instructor">Instructor *</Label>
                    <Select 
                      value={formData.instructor} 
                      onValueChange={(value) => setFormData({ ...formData, instructor: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select an instructor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Sarah Johnson">Sarah Johnson</SelectItem>
                        <SelectItem value="Emma Rodriguez">Emma Rodriguez</SelectItem>
                        <SelectItem value="Mike Wilson">Mike Wilson</SelectItem>
                        <SelectItem value="John Smith">John Smith</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="equipment">Equipment</Label>
                  <Input
                    id="equipment"
                    value={formData.equipment}
                    onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
                    placeholder="Kettlebells, dumbbells, resistance bands"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Schedule</Label>
                  <div className="flex gap-2">
                    <Input
                      value={newSchedule}
                      onChange={(e) => setNewSchedule(e.target.value)}
                      placeholder="Mon 7:00 AM"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSchedule())}
                    />
                    <Button type="button" onClick={addSchedule} size="sm">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.schedule.map((schedule) => (
                      <Badge key={schedule} variant="secondary" className="flex items-center gap-1">
                        {schedule}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => removeSchedule(schedule)}
                        />
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Benefits</Label>
                  <div className="flex gap-2">
                    <Input
                      value={newBenefit}
                      onChange={(e) => setNewBenefit(e.target.value)}
                      placeholder="Fat burning"
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addBenefit())}
                    />
                    <Button type="button" onClick={addBenefit} size="sm">
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.benefits.map((benefit) => (
                      <Badge key={benefit} variant="secondary" className="flex items-center gap-1">
                        {benefit}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => removeBenefit(benefit)}
                        />
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={isLoading}>
                  <Calendar className="h-4 w-4 mr-2" />
                  {isLoading ? 'Scheduling...' : 'Schedule Class'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {!isAdminContext && <Footer />}
    </div>
  );
};

export default ScheduleClass;

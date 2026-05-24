import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { X, Plus } from 'lucide-react';
import { FitnessClass, CreateClassData } from '@/hooks/useFitnessClasses';

interface ClassDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fitnessClass?: FitnessClass;
  onSave: (data: CreateClassData) => Promise<boolean>;
  isLoading: boolean;
}

export const ClassDialog = ({ open, onOpenChange, fitnessClass, onSave, isLoading }: ClassDialogProps) => {
  const [formData, setFormData] = useState<CreateClassData>({
    name: fitnessClass?.name || '',
    title: fitnessClass?.title || '',
    description: fitnessClass?.description || '',
    duration: fitnessClass?.duration || '',
    intensity: fitnessClass?.intensity || 'Medium',
    maxParticipants: fitnessClass?.maxParticipants || 15,
    max_capacity: fitnessClass?.max_capacity || 15,
    location: fitnessClass?.location || '',
    instructor: fitnessClass?.instructor || '',
    schedule: fitnessClass?.schedule || [],
    benefits: fitnessClass?.benefits || [],
    equipment: fitnessClass?.equipment || '',
    icon: fitnessClass?.icon || '💪',
  });
  
  const [newSchedule, setNewSchedule] = useState('');
  const [newBenefit, setNewBenefit] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await onSave(formData);
    if (success) {
      onOpenChange(false);
      if (!fitnessClass) {
        setFormData({
          name: '',
          title: '',
          description: '',
          duration: '',
          intensity: 'Medium',
          maxParticipants: 15,
          max_capacity: 15,
          location: '',
          instructor: '',
          schedule: [],
          benefits: [],
          equipment: '',
          icon: '💪',
        });
      }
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{fitnessClass ? 'Edit Class' : 'Add New Class'}</DialogTitle>
          <DialogDescription>
            {fitnessClass ? 'Update class information' : 'Create a new fitness class'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Class Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ 
                  ...prev, 
                  name: e.target.value,
                  title: e.target.value 
                }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="icon">Icon</Label>
              <Input
                id="icon"
                value={formData.icon}
                onChange={(e) => setFormData(prev => ({ ...prev, icon: e.target.value }))}
                placeholder="🔥"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              required
              rows={2}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Duration *</Label>
              <Input
                id="duration"
                value={formData.duration}
                onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                placeholder="45 min"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="intensity">Intensity *</Label>
              <Select 
                value={formData.intensity} 
                onValueChange={(value: 'Low' | 'Medium' | 'High') => 
                  setFormData(prev => ({ ...prev, intensity: value }))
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
              <Label htmlFor="maxParticipants">Max Participants *</Label>
              <Input
                id="maxParticipants"
                type="number"
                value={formData.maxParticipants}
                onChange={(e) => {
                  const value = parseInt(e.target.value) || 0;
                  setFormData(prev => ({ 
                    ...prev, 
                    maxParticipants: value,
                    max_capacity: value 
                  }));
                }}
                required
                min="1"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="instructor">Instructor *</Label>
              <Input
                id="instructor"
                value={formData.instructor}
                onChange={(e) => setFormData(prev => ({ ...prev, instructor: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="equipment">Equipment</Label>
            <Input
              id="equipment"
              value={formData.equipment}
              onChange={(e) => setFormData(prev => ({ ...prev, equipment: e.target.value }))}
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

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Saving...' : fitnessClass ? 'Update Class' : 'Create Class'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

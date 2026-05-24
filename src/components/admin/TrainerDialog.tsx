import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X, Plus } from 'lucide-react';
import { Trainer, CreateTrainerData } from '@/hooks/useTrainers';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

interface TrainerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trainer?: Trainer;
  onSave: (data: CreateTrainerData) => Promise<void>;
  isLoading: boolean;
}

const specializationOptions = [
  'Personal Training',
  'Weight Training',
  'Cardio Training',
  'Yoga',
  'Pilates',
  'CrossFit',
  'Nutrition Coaching',
  'Rehabilitation',
  'Sports Performance',
  'Group Fitness',
  'Strength Training',
  'Functional Training',
  'HIIT',
  'Boxing',
  'Martial Arts'
];

export const TrainerDialog = ({ open, onOpenChange, trainer, onSave, isLoading }: TrainerDialogProps) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<CreateTrainerData>({
    name: '',
    email: '',
    phone: '',
    bio: '',
    specialization: [],
    image_url: '',
  });
  const [selectedSpecialization, setSelectedSpecialization] = useState('');
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [checkingEmail, setCheckingEmail] = useState(false);

  useEffect(() => {
    if (trainer) {
      setFormData({
        name: trainer.name || '',
        email: trainer.email || '',
        phone: trainer.phone || '',
        bio: trainer.bio || '',
        specialization: trainer.specialization || [],
        image_url: trainer.image_url || '',
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        bio: '',
        specialization: [],
        image_url: '',
      });
    }
    setErrors({});
  }, [trainer, open]);

  const checkEmailExists = async (email: string): Promise<boolean> => {
    if (!email.trim() || (trainer && email === trainer.email)) {
      return false;
    }

    setCheckingEmail(true);
    try {
      const { data, error } = await supabase
        .from('trainers')
        .select('id')
        .eq('email', email.trim().toLowerCase())
        .eq('is_active', true);

      if (error) {
        console.error('Error checking email:', error);
        return false;
      }

      return data && data.length > 0;
    } catch (error) {
      console.error('Error checking email:', error);
      return false;
    } finally {
      setCheckingEmail(false);
    }
  };

  const validateForm = async () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    } else {
      const emailExists = await checkEmailExists(formData.email);
      if (emailExists) {
        newErrors.email = 'A trainer with this email already exists';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const isValid = await validateForm();
    if (!isValid) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors before submitting",
        variant: "destructive",
      });
      return;
    }

    setSaving(true);
    try {
      await onSave(formData);
      if (!trainer) {
        setFormData({
          name: '',
          email: '',
          phone: '',
          bio: '',
          specialization: [],
          image_url: '',
        });
      }
      onOpenChange(false);
      toast({
        title: "Success",
        description: trainer ? "Trainer updated successfully!" : "Trainer created successfully!",
      });
    } catch (error: any) {
      console.error('Error saving trainer:', error);
      toast({
        title: "Error",
        description: error?.message || "Failed to save trainer. Please try again.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  const addSpecialization = () => {
    if (selectedSpecialization && !formData.specialization.includes(selectedSpecialization)) {
      setFormData(prev => ({
        ...prev,
        specialization: [...prev.specialization, selectedSpecialization]
      }));
      setSelectedSpecialization('');
    }
  };

  const removeSpecialization = (spec: string) => {
    setFormData(prev => ({
      ...prev,
      specialization: prev.specialization.filter(s => s !== spec)
    }));
  };

  const availableSpecializations = specializationOptions.filter(
    option => !formData.specialization.includes(option)
  );

  const handleEmailBlur = async () => {
    if (formData.email && formData.email !== trainer?.email) {
      const emailExists = await checkEmailExists(formData.email);
      if (emailExists) {
        setErrors(prev => ({ ...prev, email: 'A trainer with this email already exists' }));
      } else {
        setErrors(prev => {
          const { email, ...rest } = prev;
          return rest;
        });
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{trainer ? 'Edit Trainer' : 'Add New Trainer'}</DialogTitle>
          <DialogDescription>
            {trainer ? 'Update trainer information' : 'Create a new trainer profile'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter trainer's full name"
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                onBlur={handleEmailBlur}
                placeholder="trainer@example.com"
                className={errors.email ? 'border-red-500' : ''}
                disabled={checkingEmail}
              />
              {checkingEmail && <p className="text-sm text-blue-500">Checking email availability...</p>}
              {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="image_url">Profile Image URL</Label>
              <Input
                id="image_url"
                value={formData.image_url}
                onChange={(e) => setFormData(prev => ({ ...prev, image_url: e.target.value }))}
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>

          {formData.image_url && (
            <div className="space-y-2">
              <Label>Image Preview</Label>
              <div className="w-20 h-20 border rounded-lg overflow-hidden">
                <img 
                  src={formData.image_url} 
                  alt="Preview" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
              rows={3}
              placeholder="Tell us about the trainer's experience and qualifications..."
            />
          </div>

          <div className="space-y-2">
            <Label>Specializations</Label>
            <div className="flex gap-2">
              <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Select a specialization" />
                </SelectTrigger>
                <SelectContent>
                  {availableSpecializations.map((option) => (
                    <SelectItem key={option} value={option}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button 
                type="button" 
                onClick={addSpecialization} 
                size="sm"
                disabled={!selectedSpecialization}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.specialization.map((spec) => (
                <Badge key={spec} variant="secondary" className="flex items-center gap-1">
                  {spec}
                  <X 
                    className="h-3 w-3 cursor-pointer hover:text-destructive" 
                    onClick={() => removeSpecialization(spec)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={saving || isLoading || !formData.name || !formData.email || checkingEmail || !!errors.email}
            >
              {saving ? 'Saving...' : trainer ? 'Update Trainer' : 'Create Trainer'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

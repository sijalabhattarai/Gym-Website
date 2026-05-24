import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export interface FitnessClass {
  id: string;
  title: string;
  name: string;
  description: string;
  duration: string;
  intensity: 'Low' | 'Medium' | 'High';
  maxParticipants: number;
  max_capacity: number;
  current_bookings: number;
  location: string;
  instructor: string;
  schedule: string[];
  benefits: string[];
  equipment: string;
  icon: string;
  status: 'scheduled' | 'active' | 'cancelled' | 'completed';
  scheduled_at?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateClassData {
  name: string;
  title: string;
  description: string;
  duration: string;
  intensity: 'Low' | 'Medium' | 'High';
  maxParticipants: number;
  max_capacity: number;
  location: string;
  instructor: string;
  schedule: string[];
  benefits: string[];
  equipment: string;
  icon: string;
}

const mockClasses: FitnessClass[] = [
  {
    id: '1',
    name: "HIIT Training",
    title: "HIIT Training",
    description: "High-intensity interval training to burn calories and build strength",
    duration: "45 min",
    intensity: "High",
    maxParticipants: 12,
    max_capacity: 12,
    current_bookings: 8,
    location: "Studio A",
    instructor: "Sarah Johnson",
    schedule: ["Mon 7:00 AM", "Wed 6:00 PM", "Fri 7:00 AM"],
    benefits: ["Fat burning", "Cardiovascular health", "Full body workout"],
    equipment: "Kettlebells, dumbbells, resistance bands",
    icon: "🔥",
    status: "active",
    scheduled_at: new Date(Date.now() + 86400000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    name: "Yoga Flow",
    title: "Yoga Flow",
    description: "Dynamic yoga sequences to improve flexibility and mindfulness",
    duration: "60 min",
    intensity: "Low",
    maxParticipants: 20,
    max_capacity: 20,
    current_bookings: 15,
    location: "Studio B",
    instructor: "Emma Rodriguez",
    schedule: ["Tue 9:00 AM", "Thu 7:00 PM", "Sat 10:00 AM"],
    benefits: ["Flexibility", "Stress relief", "Balance improvement"],
    equipment: "Yoga mats, blocks, straps",
    icon: "🧘",
    status: "active",
    scheduled_at: new Date(Date.now() + 172800000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '3',
    name: "Strength Training",
    title: "Strength Training",
    description: "Build muscle and increase strength with progressive resistance training",
    duration: "50 min",
    intensity: "Medium",
    maxParticipants: 15,
    max_capacity: 15,
    current_bookings: 10,
    location: "Weight Room",
    instructor: "Mike Wilson",
    schedule: ["Mon 6:00 PM", "Wed 7:00 AM", "Fri 6:00 PM"],
    benefits: ["Muscle building", "Bone density", "Metabolic boost"],
    equipment: "Barbells, dumbbells, weight machines",
    icon: "💪",
    status: "active",
    scheduled_at: new Date(Date.now() + 259200000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '4',
    name: "Zumba",
    title: "Zumba",
    description: "High-energy dance fitness combining Latin and international music",
    duration: "55 min",
    intensity: "Medium",
    maxParticipants: 25,
    max_capacity: 25,
    current_bookings: 18,
    location: "Main Studio",
    instructor: "Maria Garcia",
    schedule: ["Tue 6:00 PM", "Thu 6:00 PM", "Sat 11:00 AM"],
    benefits: ["Cardio fitness", "Coordination", "Fun workout", "Stress relief"],
    equipment: "None required - just bring energy!",
    icon: "💃",
    status: "active",
    scheduled_at: new Date(Date.now() + 172800000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '5',
    name: "Spinning",
    title: "Spinning",
    description: "Indoor cycling workout with music and motivational coaching",
    duration: "45 min",
    intensity: "High",
    maxParticipants: 20,
    max_capacity: 20,
    current_bookings: 16,
    location: "Spin Studio",
    instructor: "Alex Chen",
    schedule: ["Mon 6:00 AM", "Wed 7:00 PM", "Fri 6:00 AM", "Sun 9:00 AM"],
    benefits: ["Cardiovascular endurance", "Lower body strength", "Calorie burn"],
    equipment: "Stationary bikes, water bottle",
    icon: "🚴",
    status: "active",
    scheduled_at: new Date(Date.now() + 86400000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '6',
    name: "Pilates",
    title: "Pilates",
    description: "Low-impact exercise focusing on core strength, flexibility, and posture",
    duration: "55 min",
    intensity: "Low",
    maxParticipants: 16,
    max_capacity: 16,
    current_bookings: 12,
    location: "Studio C",
    instructor: "Lisa Wang",
    schedule: ["Mon 9:00 AM", "Wed 10:00 AM", "Fri 9:00 AM"],
    benefits: ["Core strength", "Posture improvement", "Flexibility", "Mind-body connection"],
    equipment: "Pilates mats, resistance bands, small balls",
    icon: "🤸",
    status: "active",
    scheduled_at: new Date(Date.now() + 86400000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '7',
    name: "Boxing",
    title: "Boxing",
    description: "High-intensity boxing workout combining technique and fitness",
    duration: "60 min",
    intensity: "High",
    maxParticipants: 14,
    max_capacity: 14,
    current_bookings: 9,
    location: "Boxing Studio",
    instructor: "Tommy Rodriguez",
    schedule: ["Tue 7:00 PM", "Thu 7:00 PM", "Sat 2:00 PM"],
    benefits: ["Full body workout", "Stress relief", "Coordination", "Self-defense skills"],
    equipment: "Boxing gloves, hand wraps, heavy bags",
    icon: "🥊",
    status: "active",
    scheduled_at: new Date(Date.now() + 172800000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '8',
    name: "Kickboxing",
    title: "Kickboxing",
    description: "Combat-inspired cardio workout with kicks, punches, and conditioning",
    duration: "50 min",
    intensity: "High",
    maxParticipants: 16,
    max_capacity: 16,
    current_bookings: 11,
    location: "Combat Studio",
    instructor: "Jessica Kim",
    schedule: ["Mon 7:00 PM", "Wed 6:00 PM", "Fri 7:00 PM"],
    benefits: ["Cardio conditioning", "Leg strength", "Core stability", "Stress release"],
    equipment: "Gloves, shin guards (optional), mats",
    icon: "🦵",
    status: "active",
    scheduled_at: new Date(Date.now() + 86400000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '9',
    name: "Circuit Training",
    title: "Circuit Training",
    description: "Fast-paced workout rotating through different exercise stations",
    duration: "40 min",
    intensity: "Medium",
    maxParticipants: 18,
    max_capacity: 18,
    current_bookings: 14,
    location: "Functional Training Area",
    instructor: "David Park",
    schedule: ["Tue 6:00 AM", "Thu 6:00 AM", "Sat 8:00 AM"],
    benefits: ["Full body conditioning", "Time efficient", "Variety", "Functional strength"],
    equipment: "Various stations with different equipment",
    icon: "🔄",
    status: "active",
    scheduled_at: new Date(Date.now() + 172800000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '10',
    name: "Core Strengthening",
    title: "Core Strengthening",
    description: "Targeted workout focusing on abdominal and core muscle development",
    duration: "30 min",
    intensity: "Medium",
    maxParticipants: 20,
    max_capacity: 20,
    current_bookings: 16,
    location: "Mat Area",
    instructor: "Rachel Green",
    schedule: ["Mon 12:00 PM", "Wed 12:00 PM", "Fri 12:00 PM"],
    benefits: ["Core strength", "Posture improvement", "Back health", "Athletic performance"],
    equipment: "Exercise mats, stability balls, resistance bands",
    icon: "🎯",
    status: "active",
    scheduled_at: new Date(Date.now() + 86400000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '11',
    name: "Personal Training",
    title: "Personal Training",
    description: "One-on-one customized training sessions with certified trainers",
    duration: "60 min",
    intensity: "Medium",
    maxParticipants: 1,
    max_capacity: 1,
    current_bookings: 0,
    location: "Personal Training Area",
    instructor: "Various Trainers",
    schedule: ["By Appointment"],
    benefits: ["Personalized program", "Proper form", "Goal-specific training", "Faster results"],
    equipment: "Customized based on individual needs",
    icon: "👨‍🏫",
    status: "active",
    scheduled_at: new Date(Date.now() + 86400000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '12',
    name: "Group Classes",
    title: "Group Classes",
    description: "Various group fitness classes for all fitness levels and interests",
    duration: "45-60 min",
    intensity: "Medium",
    maxParticipants: 20,
    max_capacity: 20,
    current_bookings: 15,
    location: "Group Fitness Studio",
    instructor: "Multiple Instructors",
    schedule: ["Daily - Various Times"],
    benefits: ["Social interaction", "Motivation", "Variety", "Expert instruction"],
    equipment: "Varies by class type",
    icon: "👥",
    status: "active",
    scheduled_at: new Date(Date.now() + 86400000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '13',
    name: "Specialized Programs",
    title: "Specialized Programs",
    description: "Targeted programs for specific goals like weight loss, athletic performance, or rehabilitation",
    duration: "Varies",
    intensity: "Medium",
    maxParticipants: 10,
    max_capacity: 10,
    current_bookings: 6,
    location: "Specialized Training Room",
    instructor: "Specialist Trainers",
    schedule: ["Enrollment Based"],
    benefits: ["Goal-specific training", "Expert guidance", "Progressive programming", "Measurable results"],
    equipment: "Program-specific equipment",
    icon: "🎖️",
    status: "active",
    scheduled_at: new Date(Date.now() + 259200000).toISOString(),
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const useFitnessClasses = () => {
  const [classes, setClasses] = useState<FitnessClass[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Load mock data
    setClasses(mockClasses);
  }, []);

  const createClass = async (classData: CreateClassData): Promise<boolean> => {
    setIsLoading(true);
    try {
      const newClass: FitnessClass = {
        id: crypto.randomUUID(),
        ...classData,
        title: classData.name,
        max_capacity: classData.maxParticipants,
        current_bookings: 0,
        status: 'scheduled',
        is_active: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      
      setClasses(prev => [...prev, newClass]);
      
      toast({
        title: "Success",
        description: "Class created successfully!",
      });
      
      return true;
    } catch (error) {
      console.error('Error creating class:', error);
      toast({
        title: "Error",
        description: "Failed to create class. Please try again.",
        variant: "destructive",
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const updateClass = async (id: string, updateData: Partial<CreateClassData>): Promise<boolean> => {
    setIsLoading(true);
    try {
      setClasses(prev => prev.map(cls => 
        cls.id === id 
          ? { 
              ...cls, 
              ...updateData, 
              title: updateData.name || cls.title,
              max_capacity: updateData.maxParticipants || cls.max_capacity,
              updated_at: new Date().toISOString() 
            }
          : cls
      ));
      
      toast({
        title: "Success",
        description: "Class updated successfully!",
      });
      
      return true;
    } catch (error) {
      console.error('Error updating class:', error);
      toast({
        title: "Error",
        description: "Failed to update class. Please try again.",
        variant: "destructive",
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteClass = async (id: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      setClasses(prev => prev.filter(cls => cls.id !== id));
      
      toast({
        title: "Success",
        description: "Class deleted successfully!",
      });
      
      return true;
    } catch (error) {
      console.error('Error deleting class:', error);
      toast({
        title: "Error",
        description: "Failed to delete class. Please try again.",
        variant: "destructive",
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    classes,
    isLoading,
    createClass,
    updateClass,
    deleteClass,
  };
};

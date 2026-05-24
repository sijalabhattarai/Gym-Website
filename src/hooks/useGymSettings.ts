import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/hooks/use-toast';
import { fetchGymSettings, updateGymSettings } from '@/api/gymSettingsApi';

export interface GymSettings {
  gymName: string;
  gymPhone: string;
  gymEmail: string;
  gymAddress: string;
  operatingHours: {
    [key: string]: {
      openTime: string;
      closeTime: string;
      isOpen: boolean;
    };
  };
  membershipPrices: {
    basic: number;
    premium: number;
    family: number;
  };
  features: {
    autoRenewal: boolean;
    trialPeriod: boolean;
    classReminders: boolean;
    membershipExpiryAlerts: boolean;
    paymentConfirmations: boolean;
  };
  homepage: {
    hero: {
      title: string;
      subtitle: string;
      primaryButtonText: string;
      secondaryButtonText: string;
      backgroundImage: string;
    };
    about: {
      title: string;
      description: string;
      features: string[];
    };
    services: {
      title: string;
      subtitle: string;
      serviceList: Array<{
        title: string;
        description: string;
        icon: string;
      }>;
    };
    footer: {
      description: string;
      socialLinks: {
        facebook: string;
        instagram: string;
        twitter: string;
        youtube: string;
      };
    };
  };
}

const defaultSettings: GymSettings = {
  gymName: 'FitZone Fitness Center',
  gymPhone: '+1 (555) 123-4567',
  gymEmail: 'info@fitzone.com',
  gymAddress: '123 Fitness Street, Healthy City, HC 12345',
  operatingHours: {
    Monday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
    Tuesday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
    Wednesday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
    Thursday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
    Friday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
    Saturday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
    Sunday: { openTime: '08:00', closeTime: '20:00', isOpen: false },
  },
  membershipPrices: {
    basic: 29.99,
    premium: 49.99,
    family: 79.99,
  },
  features: {
    autoRenewal: true,
    trialPeriod: true,
    classReminders: true,
    membershipExpiryAlerts: true,
    paymentConfirmations: true,
  },
  homepage: {
    hero: {
      title: 'Achieve Your Fitness Goals with Us',
      subtitle: 'Transform your body and mind at FitZone. Premium equipment, expert trainers, and a community that supports your journey.',
      primaryButtonText: 'Start Your Journey',
      secondaryButtonText: 'View Classes',
      backgroundImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
    },
    about: {
      title: 'About FitZone',
      description: 'We are committed to helping you achieve your fitness goals with state-of-the-art equipment, expert guidance, and a supportive community.',
      features: ['Modern Equipment', 'Expert Trainers', 'Flexible Hours', 'Community Support']
    },
    services: {
      title: 'Our Services',
      subtitle: 'Comprehensive fitness solutions designed to help you achieve your goals',
      serviceList: [
        {
          title: 'Strength Training',
          description: 'Build muscle and increase your strength with our comprehensive weight training programs and expert guidance.',
          icon: 'Dumbbell'
        },
        {
          title: 'Cardio Workouts',
          description: 'Improve your cardiovascular health with our range of cardio equipment and high-energy group classes.',
          icon: 'Heart'
        },
        {
          title: 'Group Classes',
          description: 'Join our motivating group classes including Yoga, Pilates, Zumba, and HIIT for all fitness levels.',
          icon: 'Users'
        },
        {
          title: 'Personal Training',
          description: 'Get one-on-one attention with our certified personal trainers to reach your goals faster.',
          icon: 'Clock'
        }
      ]
    },
    footer: {
      description: 'Your premier destination for fitness excellence and personal transformation. Join our community today!',
      socialLinks: {
        facebook: '#',
        instagram: '#',
        twitter: '#',
        youtube: '#'
      }
    }
  }
};

export const useGymSettings = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Fetch settings from database
  const settingsQuery = useQuery({
    queryKey: ['gym-settings'],
    queryFn: fetchGymSettings,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });

  // Update settings mutation
  const updateMutation = useMutation({
    mutationFn: updateGymSettings,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['gym-settings'] });
      toast({
        title: "Success",
        description: "Settings saved successfully!",
      });
    },
    onError: (error: any) => {
      console.error('Error saving settings:', error);
      toast({
        title: "Error",
        description: error?.message || "Failed to save settings. Please try again.",
        variant: "destructive",
      });
    },
  });

  const resetSettings = async () => {
    try {
      await updateMutation.mutateAsync(defaultSettings);
      toast({
        title: "Settings Reset",
        description: "All settings have been reset to default values.",
      });
    } catch (error) {
      console.error('Error resetting settings:', error);
    }
  };

  return {
    settings: settingsQuery.data || defaultSettings,
    isLoading: settingsQuery.isLoading,
    error: settingsQuery.error,
    updateSettings: updateMutation.mutateAsync,
    resetSettings,
    isUpdating: updateMutation.isPending,
  };
};

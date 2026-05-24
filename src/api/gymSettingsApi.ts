
import { supabase } from '@/integrations/supabase/client';
import type { GymSettings } from '@/hooks/useGymSettings';

export const fetchGymSettings = async (): Promise<GymSettings> => {
  try {
    console.log('Fetching gym settings from database...');
    
    const { data, error } = await supabase
      .from('gym_settings')
      .select('setting_key, setting_value');
    
    if (error) {
      console.error('Error fetching gym settings:', error);
      throw error;
    }
    
    console.log('Raw settings data:', data);
    
    // Convert array of settings to the expected format
    const settings: Partial<GymSettings> = {};
    
    data?.forEach((setting) => {
      const key = setting.setting_key;
      const value = setting.setting_value;
      
      if (key === 'gym_info') {
        Object.assign(settings, value as any);
      } else if (key === 'operating_hours') {
        settings.operatingHours = value as GymSettings['operatingHours'];
      } else if (key === 'membership_prices') {
        settings.membershipPrices = value as GymSettings['membershipPrices'];
      } else if (key === 'features') {
        settings.features = value as GymSettings['features'];
      } else if (key === 'homepage') {
        settings.homepage = value as GymSettings['homepage'];
      }
    });
    
    console.log('Processed settings:', settings);
    
    // Return settings with defaults if needed
    return {
      gymName: settings.gymName || 'FitZone Fitness Center',
      gymPhone: settings.gymPhone || '+1 (555) 123-4567',
      gymEmail: settings.gymEmail || 'info@fitzone.com',
      gymAddress: settings.gymAddress || '123 Fitness Street, Healthy City, HC 12345',
      operatingHours: settings.operatingHours || {
        Monday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
        Tuesday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
        Wednesday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
        Thursday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
        Friday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
        Saturday: { openTime: '06:00', closeTime: '22:00', isOpen: true },
        Sunday: { openTime: '08:00', closeTime: '20:00', isOpen: false },
      },
      membershipPrices: settings.membershipPrices || {
        basic: 29.99,
        premium: 49.99,
        family: 79.99,
      },
      features: settings.features || {
        autoRenewal: true,
        trialPeriod: true,
        classReminders: true,
        membershipExpiryAlerts: true,
        paymentConfirmations: true,
      },
      homepage: settings.homepage || {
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
    } as GymSettings;
  } catch (error) {
    console.error('Failed to fetch gym settings:', error);
    throw error;
  }
};

export const updateGymSettings = async (newSettings: Partial<GymSettings>) => {
  try {
    console.log('Updating gym settings in database:', newSettings);
    
    // Prepare updates for different setting keys
    const updates: Array<{ setting_key: string; setting_value: any }> = [];
    
    // Update gym info
    if (newSettings.gymName !== undefined || newSettings.gymPhone !== undefined || 
        newSettings.gymEmail !== undefined || newSettings.gymAddress !== undefined) {
      updates.push({
        setting_key: 'gym_info',
        setting_value: {
          gymName: newSettings.gymName,
          gymPhone: newSettings.gymPhone,
          gymEmail: newSettings.gymEmail,
          gymAddress: newSettings.gymAddress,
        }
      });
    }
    
    // Update operating hours
    if (newSettings.operatingHours) {
      updates.push({
        setting_key: 'operating_hours',
        setting_value: newSettings.operatingHours
      });
    }
    
    // Update membership prices
    if (newSettings.membershipPrices) {
      updates.push({
        setting_key: 'membership_prices',
        setting_value: newSettings.membershipPrices
      });
    }
    
    // Update features
    if (newSettings.features) {
      updates.push({
        setting_key: 'features',
        setting_value: newSettings.features
      });
    }
    
    // Update homepage settings
    if (newSettings.homepage) {
      updates.push({
        setting_key: 'homepage',
        setting_value: newSettings.homepage
      });
    }
    
    // Execute all updates
    for (const update of updates) {
      const { error } = await supabase
        .from('gym_settings')
        .upsert(update, { onConflict: 'setting_key' });
      
      if (error) {
        console.error('Error updating setting:', update.setting_key, error);
        throw error;
      }
    }
    
    console.log('Gym settings updated successfully');
    return true;
  } catch (error) {
    console.error('Failed to update gym settings:', error);
    throw error;
  }
};

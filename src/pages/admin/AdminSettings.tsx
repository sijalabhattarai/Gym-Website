import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Settings, Save, Building, Clock, Users, Mail, RotateCcw, Home, Info, Wrench, Image } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { useGymSettings } from '@/hooks/useGymSettings';
import { Alert, AlertDescription } from '@/components/ui/alert';

const AdminSettings = () => {
  const { settings, updateSettings, resetSettings, isLoading, isUpdating, error } = useGymSettings();
  const [localSettings, setLocalSettings] = useState(settings);

  // Update local settings when database settings change
  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleSave = async () => {
    try {
      await updateSettings(localSettings);
    } catch (error) {
      console.error('Failed to save settings:', error);
    }
  };

  const handleReset = async () => {
    if (window.confirm('Are you sure you want to reset all settings to default values? This action cannot be undone.')) {
      try {
        await resetSettings();
      } catch (error) {
        console.error('Failed to reset settings:', error);
      }
    }
  };

  const updateLocalSetting = (path: string, value: any) => {
    const keys = path.split('.');
    const newSettings = { ...localSettings };
    let current = newSettings;
    
    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]];
    }
    current[keys[keys.length - 1]] = value;
    
    setLocalSettings(newSettings);
  };

  const updateServiceItem = (index: number, field: string, value: string) => {
    const newServices = [...localSettings.homepage.services.serviceList];
    newServices[index] = { ...newServices[index], [field]: value };
    updateLocalSetting('homepage.services.serviceList', newServices);
  };

  const updateAboutFeature = (index: number, value: string) => {
    const newFeatures = [...localSettings.homepage.about.features];
    newFeatures[index] = value;
    updateLocalSetting('homepage.about.features', newFeatures);
  };

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold">System Settings</h1>
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={handleReset}
              disabled={isUpdating}
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Default
            </Button>
            <Button 
              onClick={handleSave} 
              disabled={isUpdating}
            >
              <Save className="h-4 w-4 mr-2" />
              {isUpdating ? 'Saving...' : 'Save Settings'}
            </Button>
          </div>
        </div>
        
        <p className="text-muted-foreground">Configure gym settings and system preferences. Changes will be visible to all users.</p>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>
              Failed to load settings. Please refresh the page or try again later.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid gap-6">
          {/* Homepage Hero Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="h-5 w-5" />
                Homepage Hero Section
              </CardTitle>
              <CardDescription>Customize the main hero section of your homepage</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="heroTitle">Hero Title</Label>
                  <Input 
                    id="heroTitle" 
                    value={localSettings.homepage.hero.title}
                    onChange={(e) => updateLocalSetting('homepage.hero.title', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="heroBackground">Background Image URL</Label>
                  <Input 
                    id="heroBackground" 
                    value={localSettings.homepage.hero.backgroundImage}
                    onChange={(e) => updateLocalSetting('homepage.hero.backgroundImage', e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="heroSubtitle">Hero Subtitle</Label>
                <Textarea 
                  id="heroSubtitle" 
                  value={localSettings.homepage.hero.subtitle}
                  onChange={(e) => updateLocalSetting('homepage.hero.subtitle', e.target.value)}
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="primaryButton">Primary Button Text</Label>
                  <Input 
                    id="primaryButton" 
                    value={localSettings.homepage.hero.primaryButtonText}
                    onChange={(e) => updateLocalSetting('homepage.hero.primaryButtonText', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="secondaryButton">Secondary Button Text</Label>
                  <Input 
                    id="secondaryButton" 
                    value={localSettings.homepage.hero.secondaryButtonText}
                    onChange={(e) => updateLocalSetting('homepage.hero.secondaryButtonText', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Homepage About Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                Homepage About Section
              </CardTitle>
              <CardDescription>Configure the about section content</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="aboutTitle">About Title</Label>
                <Input 
                  id="aboutTitle" 
                  value={localSettings.homepage.about.title}
                  onChange={(e) => updateLocalSetting('homepage.about.title', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="aboutDescription">About Description</Label>
                <Textarea 
                  id="aboutDescription" 
                  value={localSettings.homepage.about.description}
                  onChange={(e) => updateLocalSetting('homepage.about.description', e.target.value)}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label>About Features</Label>
                {localSettings.homepage.about.features.map((feature, index) => (
                  <Input 
                    key={index}
                    value={feature}
                    onChange={(e) => updateAboutFeature(index, e.target.value)}
                    placeholder={`Feature ${index + 1}`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Homepage Services Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                Homepage Services Section
              </CardTitle>
              <CardDescription>Customize the services section</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="servicesTitle">Services Title</Label>
                  <Input 
                    id="servicesTitle" 
                    value={localSettings.homepage.services.title}
                    onChange={(e) => updateLocalSetting('homepage.services.title', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="servicesSubtitle">Services Subtitle</Label>
                  <Input 
                    id="servicesSubtitle" 
                    value={localSettings.homepage.services.subtitle}
                    onChange={(e) => updateLocalSetting('homepage.services.subtitle', e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <Label>Service Items</Label>
                {localSettings.homepage.services.serviceList.map((service, index) => (
                  <Card key={index} className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Service Title</Label>
                        <Input 
                          value={service.title}
                          onChange={(e) => updateServiceItem(index, 'title', e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Icon Name</Label>
                        <Input 
                          value={service.icon}
                          onChange={(e) => updateServiceItem(index, 'icon', e.target.value)}
                          placeholder="e.g., Dumbbell, Heart, Users"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea 
                          value={service.description}
                          onChange={(e) => updateServiceItem(index, 'description', e.target.value)}
                          rows={2}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Homepage Footer Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Image className="h-5 w-5" />
                Homepage Footer Section
              </CardTitle>
              <CardDescription>Configure footer content and social links</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="footerDescription">Footer Description</Label>
                <Textarea 
                  id="footerDescription" 
                  value={localSettings.homepage.footer.description}
                  onChange={(e) => updateLocalSetting('homepage.footer.description', e.target.value)}
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="facebookLink">Facebook URL</Label>
                  <Input 
                    id="facebookLink" 
                    value={localSettings.homepage.footer.socialLinks.facebook}
                    onChange={(e) => updateLocalSetting('homepage.footer.socialLinks.facebook', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="instagramLink">Instagram URL</Label>
                  <Input 
                    id="instagramLink" 
                    value={localSettings.homepage.footer.socialLinks.instagram}
                    onChange={(e) => updateLocalSetting('homepage.footer.socialLinks.instagram', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="twitterLink">Twitter URL</Label>
                  <Input 
                    id="twitterLink" 
                    value={localSettings.homepage.footer.socialLinks.twitter}
                    onChange={(e) => updateLocalSetting('homepage.footer.socialLinks.twitter', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="youtubeLink">YouTube URL</Label>
                  <Input 
                    id="youtubeLink" 
                    value={localSettings.homepage.footer.socialLinks.youtube}
                    onChange={(e) => updateLocalSetting('homepage.footer.socialLinks.youtube', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Gym Information
              </CardTitle>
              <CardDescription>Basic gym details and contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="gymName">Gym Name</Label>
                  <Input 
                    id="gymName" 
                    value={localSettings.gymName}
                    onChange={(e) => updateLocalSetting('gymName', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gymPhone">Phone Number</Label>
                  <Input 
                    id="gymPhone" 
                    value={localSettings.gymPhone}
                    onChange={(e) => updateLocalSetting('gymPhone', e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="gymEmail">Email Address</Label>
                <Input 
                  id="gymEmail" 
                  type="email" 
                  value={localSettings.gymEmail}
                  onChange={(e) => updateLocalSetting('gymEmail', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gymAddress">Address</Label>
                <Textarea 
                  id="gymAddress" 
                  value={localSettings.gymAddress} 
                  onChange={(e) => updateLocalSetting('gymAddress', e.target.value)}
                  rows={2} 
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Operating Hours
              </CardTitle>
              <CardDescription>Set gym operating hours for each day of the week</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {daysOfWeek.map((day) => (
                <div key={day} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  <Label className="font-medium">{day}</Label>
                  <Input 
                    type="time" 
                    value={localSettings.operatingHours[day].openTime}
                    onChange={(e) => updateLocalSetting(`operatingHours.${day}.openTime`, e.target.value)}
                  />
                  <Input 
                    type="time" 
                    value={localSettings.operatingHours[day].closeTime}
                    onChange={(e) => updateLocalSetting(`operatingHours.${day}.closeTime`, e.target.value)}
                  />
                  <Switch 
                    checked={localSettings.operatingHours[day].isOpen}
                    onCheckedChange={(checked) => updateLocalSetting(`operatingHours.${day}.isOpen`, checked)}
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Membership Settings
              </CardTitle>
              <CardDescription>Configure membership plans and pricing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="basicPrice">Basic Plan Price ($)</Label>
                  <Input 
                    id="basicPrice" 
                    type="number" 
                    step="0.01"
                    value={localSettings.membershipPrices.basic}
                    onChange={(e) => updateLocalSetting('membershipPrices.basic', parseFloat(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="premiumPrice">Premium Plan Price ($)</Label>
                  <Input 
                    id="premiumPrice" 
                    type="number" 
                    step="0.01"
                    value={localSettings.membershipPrices.premium}
                    onChange={(e) => updateLocalSetting('membershipPrices.premium', parseFloat(e.target.value))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="familyPrice">Family Plan Price ($)</Label>
                  <Input 
                    id="familyPrice" 
                    type="number" 
                    step="0.01"
                    value={localSettings.membershipPrices.family}
                    onChange={(e) => updateLocalSetting('membershipPrices.family', parseFloat(e.target.value))}
                  />
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Auto-renewal</Label>
                    <p className="text-sm text-muted-foreground">Automatically renew memberships</p>
                  </div>
                  <Switch 
                    checked={localSettings.features.autoRenewal}
                    onCheckedChange={(checked) => updateLocalSetting('features.autoRenewal', checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base">Trial Period</Label>
                    <p className="text-sm text-muted-foreground">Offer 7-day free trial for new members</p>
                  </div>
                  <Switch 
                    checked={localSettings.features.trialPeriod}
                    onCheckedChange={(checked) => updateLocalSetting('features.trialPeriod', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>Configure automatic notifications and reminders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Class Reminders</Label>
                  <p className="text-sm text-muted-foreground">Send reminders 24 hours before classes</p>
                </div>
                <Switch 
                  checked={localSettings.features.classReminders}
                  onCheckedChange={(checked) => updateLocalSetting('features.classReminders', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Membership Expiry Alerts</Label>
                  <p className="text-sm text-muted-foreground">Alert members 7 days before expiry</p>
                </div>
                <Switch 
                  checked={localSettings.features.membershipExpiryAlerts}
                  onCheckedChange={(checked) => updateLocalSetting('features.membershipExpiryAlerts', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Payment Confirmations</Label>
                  <p className="text-sm text-muted-foreground">Send payment confirmation emails</p>
                </div>
                <Switch 
                  checked={localSettings.features.paymentConfirmations}
                  onCheckedChange={(checked) => updateLocalSetting('features.paymentConfirmations', checked)}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;

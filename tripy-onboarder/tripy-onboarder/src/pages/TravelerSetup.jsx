'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import AuthLayout from '@/components/AuthLayout';
import Logo from '@/components/Logo';
import api from '@/lib/api';
import { updateProfile } from '@/store/authSlice';

const TravelerSetup = () => {
  const [phone, setPhone] = useState('');
  const [bio, setBio] = useState('');
  const [preferences, setPreferences] = useState('');
  const [emergencyContact, setEmergencyContact] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await Promise.all([
        api.put('/profile', { phone, bio }),
        api.put('/profile/traveler', { preferences, emergencyContact }),
      ]);

      dispatch(updateProfile({ has_completed_setup: true, phone, bio }));

      toast({
        title: 'Profile completed!',
        description: 'Your traveler profile has been set up successfully.',
      });

      router.push('/dashboard');
    } catch (error) {
      toast({
        title: 'Setup failed',
        description: 'Could not complete your profile. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Card className="border-0 shadow-2xl">
        <CardHeader className="space-y-1">
          <Logo />
          <CardTitle className="text-2xl font-bold text-center">
            Complete Your Traveler Profile
          </CardTitle>
          <CardDescription className="text-center">
            Help us personalize your travel experience
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio">Your Bio</Label>
              <Textarea
                id="bio"
                placeholder="Tell us about yourself..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="preferences">Travel Preferences</Label>
              <Textarea
                id="preferences"
                placeholder="e.g., window seat, vegetarian meals, adventure activities"
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emergencyContact">Emergency Contact</Label>
              <Input
                id="emergencyContact"
                type="text"
                placeholder="Name and phone number"
                value={emergencyContact}
                onChange={(e) => setEmergencyContact(e.target.value)}
              />
            </div>
            <Button
              type="submit"
              variant="travel"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Completing Setup...' : 'Complete Profile'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </AuthLayout>
  );
};

export default TravelerSetup;


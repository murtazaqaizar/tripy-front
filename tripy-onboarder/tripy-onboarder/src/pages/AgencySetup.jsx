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

const AgencySetup = () => {
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [description, setDescription] = useState('');
  const [businessLicense, setBusinessLicense] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await Promise.all([
        api.put('/profile', { phone }),
        api.put('/profile/agency', { companyName, description, businessLicense }),
      ]);

      dispatch(updateProfile({ has_completed_setup: true, phone, companyName, description }));

      toast({
        title: 'Profile completed!',
        description: 'Your agency profile has been set up successfully.',
      });

      router.push('/dashboard/agency');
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
            Complete Your Agency Profile
          </CardTitle>
          <CardDescription className="text-center">
            Set up your travel agency on Tripy
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="companyName">Agency Name</Label>
              <Input
                id="companyName"
                type="text"
                placeholder="Your Travel Agency"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Contact Phone</Label>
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
              <Label htmlFor="description">Agency Description</Label>
              <Textarea
                id="description"
                placeholder="Describe your agency and services..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="businessLicense">Business License (Optional)</Label>
              <Input
                id="businessLicense"
                type="text"
                placeholder="License number"
                value={businessLicense}
                onChange={(e) => setBusinessLicense(e.target.value)}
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

export default AgencySetup;


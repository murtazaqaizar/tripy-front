'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import AuthLayout from '@/components/AuthLayout';
import Logo from '@/components/Logo';
import api from '@/lib/api';

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('Traveler');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast({
        title: 'Password mismatch',
        description: 'Passwords do not match.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);

    try {
      await api.post('/auth/register', {
        fullName,
        email,
        password,
        role: role === 'Traveler' ? 'TRAVELER' : 'AGENCY',
      });

      toast({
        title: 'Registration successful',
        description: 'Please check your email for verification code.',
      });

      router.push(`/verify?email=${encodeURIComponent(email)}`);
    } catch (error) {
      const message = error.response?.data?.error?.message || error.response?.data?.message || 'Registration failed';
      toast({
        title: 'Registration failed',
        description: message,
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
            Create Your {role} Account
          </CardTitle>
          <CardDescription className="text-center">
            Join Tripy and start your journey
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Jane Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>
            <div className="space-y-2">
              <Label>I am a</Label>
              <RadioGroup value={role} onValueChange={(value) => setRole(value)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Traveler" id="traveler" />
                  <Label htmlFor="traveler" className="font-normal cursor-pointer">
                    Traveler
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Agency" id="agency" />
                  <Label htmlFor="agency" className="font-normal cursor-pointer">
                    Travel Agency
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <Button
              type="submit"
              variant="travel"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>
        </CardContent>
      </Card>
      <div className="mt-6 text-center text-sm text-white drop-shadow-lg">
        Already have an account?{' '}
        <Link href="/login" className="text-primary font-semibold hover:underline">
          Login
        </Link>
        <br />
        Are you a Travel Agency?{' '}
        <Link href="/register" className="text-primary font-semibold hover:underline">
          Register here
        </Link>
      </div>
    </AuthLayout>
  );
};

export default Register;


'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import AuthLayout from '@/components/AuthLayout';
import Logo from '@/components/Logo';
import api from '@/lib/api';
import { setCredentials } from '@/store/authSlice';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data: loginResp } = await api.post('/auth/login', { email, password });
      const token = loginResp?.data?.token;
      
      // Get user profile
      const { data: meResp } = await api.get('/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const me = meResp?.data; // full user with nested profile
      
      dispatch(setCredentials({
        user: me,
        profile: me?.profile,
        token
      }));

      toast({
        title: 'Welcome back!',
        description: 'Successfully logged in.',
      });

      // Redirect based on setup status
      if (!me?.profile?.has_completed_setup) {
        router.push(me?.role === 'TRAVELER' ? '/setup/traveler' : '/setup/agency');
      } else {
        router.push('/dashboard');
      }
    } catch (error) {
      const message = error.response?.data?.error?.message || error.response?.data?.message || 'Invalid email or password';
      toast({
        title: 'Login failed',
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
          <CardTitle className="text-2xl font-bold text-center">Agency Portal Login</CardTitle>
          <CardDescription className="text-center">
            Manage your tours, bookings, and profile.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="agency@example.com"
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
              />
              <div className="flex justify-end">
                <Link
                  href="/forgot-password"
                  className="text-sm text-primary hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
            </div>
            <Button
              type="submit"
              variant="travel"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Login as Agency'}
            </Button>
          </form>
        </CardContent>
      </Card>
      <div className="mt-6 text-center text-sm text-white drop-shadow-lg">
        Don't have an agency account?{' '}
        <Link href="/register" className="text-primary font-semibold hover:underline">
          Register Your Agency
        </Link>
        <br />
        Not an agency?{' '}
        <Link href="/login" className="text-primary font-semibold hover:underline">
          Login as a Traveler
        </Link>
      </div>
    </AuthLayout>
  );
};

export default Login;


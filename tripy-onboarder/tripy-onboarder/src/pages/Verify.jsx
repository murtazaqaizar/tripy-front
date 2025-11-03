'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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

const Verify = () => {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const router = useRouter();
  const dispatch = useDispatch();
  const { toast } = useToast();

  useEffect(() => {
    if (!email) {
      router.push('/register');
    }
  }, [email, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data: verifyResp } = await api.post('/auth/verify', { email, otp });
      const token = verifyResp?.data?.token;
      
      // Get user profile
      const { data: meResp } = await api.get('/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      const me = meResp?.data;
      
      dispatch(setCredentials({
        user: me,
        profile: me?.profile,
        token
      }));

      toast({
        title: 'Email verified!',
        description: 'Your account has been verified successfully.',
      });

      // Redirect based on setup status
      if (!me?.profile?.has_completed_setup) {
        router.push(me?.role === 'TRAVELER' ? '/setup/traveler' : '/setup/agency');
      } else {
        router.push('/dashboard');
      }
    } catch (error) {
      const message = error.response?.data?.error?.message || error.response?.data?.message || 'Invalid or expired OTP';
      toast({
        title: 'Verification failed',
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
          <CardTitle className="text-2xl font-bold text-center">Verify Your Email</CardTitle>
          <CardDescription className="text-center">
            We sent a verification code to<br />
            <span className="font-semibold">{email}</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="otp">Verification Code</Label>
              <Input
                id="otp"
                type="text"
                placeholder="Enter 6-digit code"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                required
                maxLength={6}
                className="text-center text-2xl tracking-widest"
              />
            </div>
            <Button
              type="submit"
              variant="travel"
              className="w-full"
              disabled={isLoading || otp.length !== 6}
            >
              {isLoading ? 'Verifying...' : 'Verify Email'}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            <Link href="/register" className="text-primary hover:underline">
              Didn't receive the code? Try again
            </Link>
          </div>
        </CardContent>
      </Card>
    </AuthLayout>
  );
};

export default Verify;


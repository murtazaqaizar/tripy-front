'use client';

import { useSelector, useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { logout } from '@/store/authSlice';
import Logo from '@/components/Logo';

const Dashboard = () => {
  const { user, profile } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <Logo />
          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Welcome, {user?.fullName}!</CardTitle>
            <CardDescription>
              {user?.role} Dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium">{user?.email}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Account Type</p>
              <p className="font-medium">{user?.role}</p>
            </div>
            {profile?.phone && (
              <div>
                <p className="text-sm text-muted-foreground">Phone</p>
                <p className="font-medium">{profile.phone}</p>
              </div>
            )}
            {profile?.bio && (
              <div>
                <p className="text-sm text-muted-foreground">Bio</p>
                <p className="font-medium">{profile.bio}</p>
              </div>
            )}
            {profile?.companyName && (
              <div>
                <p className="text-sm text-muted-foreground">Company Name</p>
                <p className="font-medium">{profile.companyName}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-8 p-6 bg-secondary rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Dashboard Coming Soon</h3>
          <p className="text-muted-foreground">
            Your full {user?.role === 'Traveler' ? 'traveler' : 'agency'} dashboard with bookings, tours, and more will be available soon.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


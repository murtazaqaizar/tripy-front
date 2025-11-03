'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import TravelerSetup from '@/pages/TravelerSetup';

export default function TravelerSetupPage() {
  return (
    <ProtectedRoute>
      <TravelerSetup />
    </ProtectedRoute>
  );
}


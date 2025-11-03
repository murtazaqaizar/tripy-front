'use client';

import ProtectedRoute from '@/components/ProtectedRoute';
import AgencySetup from '@/pages/AgencySetup';

export default function AgencySetupPage() {
  return (
    <ProtectedRoute>
      <AgencySetup />
    </ProtectedRoute>
  );
}


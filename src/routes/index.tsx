import { createFileRoute, useNavigate, redirect } from '@tanstack/react-router';
import { getTokenFromStorage } from '@/shared/lib/utils';
import React from 'react';

export const Route = createFileRoute('/')({
  component: IndexPage,
  beforeLoad: async () => {
    const token = getTokenFromStorage();
    if (!token) {
      throw redirect({ to: '/login' });
    }
  },
});

function IndexPage() {
  const navigate = useNavigate();

  React.useEffect(() => {
    navigate({ to: '/employees' });
  }, [navigate]);

  return <div>Redirecting...</div>;
}

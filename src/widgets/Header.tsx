import React from 'react';
import { useLogout } from '@/entities/auth/api/hooks';
import { Button } from '@/shared/ui/button/Button';
import { useNavigate } from '@tanstack/react-router';

export const Header: React.FC = () => {
  const logout = useLogout();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate({ to: '/login' });
  };

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <Button onClick={handleLogout} variant="outline">
          Logout
        </Button>
      </div>
    </header>
  );
};

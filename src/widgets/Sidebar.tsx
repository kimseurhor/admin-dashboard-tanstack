import React from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { cn } from '@/shared/lib/utils';

export const Sidebar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="w-64 border-r border-gray-200 bg-gray-50">
      <nav className="space-y-2 p-4">
        <Link
          to="/employees"
          className={cn(
            'block rounded-lg px-4 py-2 text-sm font-medium transition-colors',
            isActive('/employees')
              ? 'bg-blue-100 text-blue-900'
              : 'text-gray-700 hover:bg-gray-100'
          )}
        >
          Employees
        </Link>
      </nav>
    </aside>
  );
};

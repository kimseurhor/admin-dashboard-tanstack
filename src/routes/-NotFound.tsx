import React from 'react';
import { useNavigate } from '@tanstack/react-router';
import { AlertCircle, Home } from 'lucide-react';

export const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-linear-to-br from-red-600 to-orange-600 rounded-2xl mb-6 shadow-2xl">
          <AlertCircle className="w-10 h-10 text-white" />
        </div>

        <h1 className="text-6xl font-black text-white mb-2">404</h1>
        <p className="text-2xl font-bold text-slate-200 mb-2">Page Not Found</p>
        <p className="text-slate-400 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <button
          onClick={() => navigate({ to: '/login' })}
          className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-blue-500/50"
        >
          <Home className="w-5 h-5" />
          Go to Login
        </button>
      </div>
    </div>
  );
};

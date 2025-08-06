import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/shared/lib';
import { AuthModal } from '@/shared/ui';

interface AuthPageProps {
  mode?: 'login' | 'signup';
}

export function AuthPage({ mode = 'login' }: AuthPageProps) {
  const { isAuthenticated } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(true);

  // Redirect if already authenticated
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // Redirect to landing if modal is closed
  if (!isModalOpen) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-te-base dark:bg-te-base-dark flex items-center justify-center">
      <AuthModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultMode={mode}
      />
    </div>
  );
}
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components';
import { LoginForm } from './LoginForm';
import { SignupForm } from './SignupForm';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultMode?: 'login' | 'signup';
}

export function AuthModal({ isOpen, onClose, defaultMode = 'login' }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(defaultMode);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-white dark:bg-te-gray-900 rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center text-te-black dark:text-te-white font-mono">
            {mode === 'login' ? 'Sign In' : 'Sign Up'}
          </DialogTitle>
        </DialogHeader>
        
        <div className="mt-6">
          <div className="flex border-b border-te-gray-200 dark:border-te-gray-800 mb-6">
            <button
              className={`flex-1 py-2 text-sm font-medium font-mono ${
                mode === 'login'
                  ? 'text-te-black dark:te-white border-b-2 border-te-black dark:te-white'
                  : 'text-te-gray-600 dark:text-te-gray-400 hover:text-te-black dark:hover:text-te-white'
              }`}
              onClick={() => setMode('login')}
            >
              Sign In
            </button>
            <button
              className={`flex-1 py-2 text-sm font-medium font-mono ${
                mode === 'signup'
                  ? 'text-te-black dark:te-white border-b-2 border-te-black dark:te-white'
                  : 'text-te-gray-600 dark:text-te-gray-400 hover:text-te-black dark:hover:text-te-white'
              }`}
              onClick={() => setMode('signup')}
            >
              Sign Up
            </button>
          </div>

          {mode === 'login' ? (
            <LoginForm onSuccess={onClose} />
          ) : (
            <SignupForm onSuccess={onClose} />
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
import { useState, useEffect } from 'react';
import { authClient } from '@/shared/lib';
import { useAuth } from '@/shared/lib';
import { Button, Input } from '../components';
import { EyeIcon, EyeOffIcon } from 'lucide-react';

interface LoginFormProps {
  onSuccess: () => void;
}

export function LoginForm({ onSuccess }: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [awaitingAuth, setAwaitingAuth] = useState(false);
  const { isAuthenticated, loading: authLoading } = useAuth();

  // Watch for authentication completion after login attempt
  useEffect(() => {
    if (awaitingAuth && isAuthenticated && !authLoading) {
      // Authentication completed successfully
      setAwaitingAuth(false);
      setLoading(false);
      onSuccess();
    }
  }, [awaitingAuth, isAuthenticated, authLoading, onSuccess]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await authClient.signIn.email({
        email,
        password,
      });
      
      // If sign-in succeeded, wait for auth state to update
      if (result?.data) {
        setAwaitingAuth(true);
        // Don't call onSuccess here - wait for useEffect to detect auth completion
      } else {
        setError('Invalid email or password. Please try again.');
        setLoading(false);
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err instanceof Error ? err.message : 'Sign in failed');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
          Email
        </label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="you@example.com"
          className="font-mono"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
          Password
        </label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
            className="font-mono pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-te-gray-500 hover:text-te-gray-700"
          >
            {showPassword ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
          </button>
        </div>
      </div>

      {error && (
        <div className="text-sm text-te-red font-mono bg-te-red/10 border border-te-red/20 rounded p-2">
          {error}
        </div>
      )}

      <Button
        type="submit"
        disabled={loading}
        className="w-full font-mono"
      >
        {loading ? 'Signing In...' : 'Sign In'}
      </Button>
    </form>
  );
}
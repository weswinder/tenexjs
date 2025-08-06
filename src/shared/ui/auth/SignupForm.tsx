import { useState, useEffect } from 'react';
import { authClient } from '@/shared/lib';
import { useAuth } from '@/shared/lib';
import { Button, Input } from '../components';
import { EyeIcon, EyeOffIcon } from 'lucide-react';

interface SignupFormProps {
  onSuccess: () => void;
}

export function SignupForm({ onSuccess }: SignupFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [awaitingAuth, setAwaitingAuth] = useState(false);
  const { isAuthenticated, loading: authLoading } = useAuth();

  // Watch for authentication completion after signup attempt
  useEffect(() => {
    if (awaitingAuth && isAuthenticated && !authLoading) {
      // Authentication completed successfully
      setAwaitingAuth(false);
      setLoading(false);
      onSuccess();
    }
  }, [awaitingAuth, isAuthenticated, authLoading, onSuccess]);

  // Auto-generate name from email
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = e.target.value;
    setEmail(newEmail);
    
    // Auto-generate name from email if name is empty
    if (!name && newEmail.includes('@')) {
      const emailPrefix = newEmail.split('@')[0];
      const generatedName = emailPrefix
        .split(/[._-]/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      setName(generatedName);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await authClient.signUp.email({
        email,
        password,
        name,
      });
      
      // If sign-up succeeded, wait for auth state to update
      if (result?.data) {
        setAwaitingAuth(true);
        // Don't call onSuccess here - wait for useEffect to detect auth completion
      } else {
        setError('Sign up failed. Please try again.');
        setLoading(false);
      }
    } catch (err) {
      console.error('Signup error:', err);
      setError(err instanceof Error ? err.message : 'Sign up failed');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="signup-email" className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
          Email
        </label>
        <Input
          id="signup-email"
          type="email"
          value={email}
          onChange={handleEmailChange}
          required
          placeholder="you@example.com"
          className="font-mono"
        />
      </div>

      <div>
        <label htmlFor="signup-name" className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
          Name
        </label>
        <Input
          id="signup-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Your full name"
          className="font-mono"
        />
      </div>

      <div>
        <label htmlFor="signup-password" className="block text-sm font-medium text-te-black dark:text-te-white font-mono mb-1">
          Password
        </label>
        <div className="relative">
          <Input
            id="signup-password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Create a password"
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

      <div className="flex items-center space-x-2">
        <input
          id="marketing-emails"
          type="checkbox"
          checked={marketingEmails}
          onChange={(e) => setMarketingEmails(e.target.checked)}
          className="rounded border-te-gray-300"
        />
        <label htmlFor="marketing-emails" className="text-sm text-te-gray-600 dark:text-te-gray-400 font-mono">
          Send me product updates and marketing emails
        </label>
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
        {loading ? 'Creating Account...' : 'Sign Up'}
      </Button>
    </form>
  );
}
import { authClient } from '@/shared/lib';

// Auth-related API actions
export const authActions = {
  signIn: async (email: string, password: string) => {
    return await authClient.signIn.email({ email, password });
  },
  
  signUp: async (email: string, password: string, name: string) => {
    return await authClient.signUp.email({ email, password, name });
  },
  
  signOut: async () => {
    return await authClient.signOut();
  },
};

// Hook for auth state
export { useAuth } from '@/shared/lib';
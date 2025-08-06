import { useCallback } from 'react';
import { authClient } from "./auth-client";

export function useAuth() {
  const { 
    data: session, 
    isPending: loading, 
    error, 
    refetch 
  } = authClient.useSession();

  const signOut = useCallback(async () => {
    try {
      // Clear any application-specific storage
      localStorage.clear();
      
      // Sign out using better-auth
      await authClient.signOut();
    } catch (err) {
      console.error('Error signing out:', err);
    }
  }, []);

  return {
    user: session?.user || null,
    loading,
    isAuthenticated: !!session?.user,
    error,
    refetch,
    signOut
  };
}
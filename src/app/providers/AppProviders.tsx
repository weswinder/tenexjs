import { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ConvexBetterAuthProvider } from "@convex-dev/better-auth/react";
import { AutumnProvider } from "autumn-js/react";
import { ConvexReactClient } from 'convex/react';
import { ThemeProvider } from './ThemeProvider';
import { authClient } from "@/shared/lib";

const convex = new ConvexReactClient(import.meta.env.VITE_CONVEX_URL as string);

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ConvexBetterAuthProvider client={convex} authClient={authClient}>
      <AutumnProvider 
        betterAuthUrl={import.meta.env.VITE_CONVEX_SITE_URL} 
        includeCredentials={true} 
        getBearerToken={() => authClient.getSessionData()?.session?.token}
      >
        <ThemeProvider>
          <BrowserRouter>
            {children}
          </BrowserRouter>
        </ThemeProvider>
      </AutumnProvider>
    </ConvexBetterAuthProvider>
  );
}
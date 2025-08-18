import { useState } from 'react';
import { Button } from '@/shared/ui';
import { AuthModal } from '@/shared/ui';

export function HeroSection() {
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <>
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-te-base dark:bg-te-base-dark">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-te-black dark:text-te-white mb-6 font-mono">
            Build Better Products
            <span className="block text-te-red font-bold">Faster</span>
          </h1>
          
          <p className="text-xl text-te-gray-600 dark:text-te-gray-400 max-w-3xl mx-auto mb-8 font-mono leading-relaxed">
            The modern boilerplate for building SaaS applications with React, Convex, Better Auth, and Autumn. 
            Get started in minutes, not weeks.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="font-mono px-8"
              onClick={() => setShowAuthModal(true)}
            >
              Get Started Now
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="font-mono px-8"
              onClick={() => window.location.href = '/docs'}
            >
              View Documentation
            </Button>
          </div>
          
          <div className="mt-12 text-sm text-te-gray-500 dark:text-te-gray-500 font-mono">
            ✨ No credit card required • 🚀 Deploy in minutes • 🔒 Secure by default
          </div>
        </div>
      </section>

      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        defaultMode="signup"
      />
    </>
  );
}
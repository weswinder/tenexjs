import { Header, Footer } from '@/shared/ui';
import { HeroSection } from './HeroSection';
import { FeaturesSection } from './FeaturesSection';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-te-base dark:bg-te-base-dark">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
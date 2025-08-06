import { Header, Footer } from '@/shared/ui';
import { PricingTable } from 'autumn-js/react';

const productDetails = [
  {
    id: "free",
    description: "Perfect for trying out Tenex",
  },
  {
    id: "starter",
    description: "Great for individual developers and small projects",
    recommendText: "Most Popular",
  },
  {
    id: "pro",
    description: "For growing teams and businesses",
  },
  {
    id: "pro_annual",
    description: "Save 20% with annual billing",
    price: {
      primaryText: "$15/month",
      secondaryText: "billed annually ($180/year)",
    },
  },
];

export function PricingPage() {
  return (
    <div className="min-h-screen bg-te-base dark:bg-te-base-dark">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-te-black dark:text-te-white mb-4 font-mono">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-te-gray-600 dark:text-te-gray-400 max-w-3xl mx-auto font-mono">
            Choose the perfect plan for your needs. Start free and upgrade anytime.
          </p>
        </div>
        
        <PricingTable productDetails={productDetails} />
        
        <div className="mt-12 text-center">
          <p className="text-te-gray-600 dark:text-te-gray-400 font-mono">
            Need a custom plan?{' '}
            <a 
              href="mailto:support@tenex.dev" 
              className="text-te-black dark:te-white hover:text-te-black dark:te-white/80 transition-colors"
            >
              Contact us
            </a>
          </p>
        </div>
        
        {/* FAQ Section */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-te-black dark:text-te-white mb-8 text-center font-mono">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="border-b border-te-gray-200 dark:border-te-gray-800 pb-6">
              <h3 className="text-lg font-semibold text-te-black dark:text-te-white mb-2 font-mono">
                Can I change plans anytime?
              </h3>
              <p className="text-te-gray-600 dark:text-te-gray-400 font-mono">
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing differences.
              </p>
            </div>
            
            <div className="border-b border-te-gray-200 dark:border-te-gray-800 pb-6">
              <h3 className="text-lg font-semibold text-te-black dark:text-te-white mb-2 font-mono">
                What happens to my data if I downgrade?
              </h3>
              <p className="text-te-gray-600 dark:text-te-gray-400 font-mono">
                Your data is always safe. If you downgrade, you'll retain access to all your existing data, but may have limited creation capabilities based on your new plan limits.
              </p>
            </div>
            
            <div className="border-b border-te-gray-200 dark:border-te-gray-800 pb-6">
              <h3 className="text-lg font-semibold text-te-black dark:text-te-white mb-2 font-mono">
                Do you offer refunds?
              </h3>
              <p className="text-te-gray-600 dark:text-te-gray-400 font-mono">
                We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, we'll provide a full refund within the first 30 days.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold text-te-black dark:text-te-white mb-2 font-mono">
                Is my data secure?
              </h3>
              <p className="text-te-gray-600 dark:text-te-gray-400 font-mono">
                Absolutely. We use enterprise-grade security measures including encryption at rest and in transit, regular security audits, and SOC 2 compliance.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/shared/ui';
import { Zap, Shield, Code, Rocket } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-8 h-8 text-te-black dark:text-te-white" />,
    title: "Lightning Fast",
    description: "Built with Vite and React 19 for optimal performance and developer experience."
  },
  {
    icon: <Shield className="w-8 h-8 text-te-black dark:text-te-white" />,
    title: "Secure by Default",
    description: "Better Auth integration with enterprise-grade security and session management."
  },
  {
    icon: <Code className="w-8 h-8 text-te-black dark:text-te-white" />,
    title: "Developer First",
    description: "Feature Sliced Design architecture with TypeScript and modern tooling."
  },
  {
    icon: <Rocket className="w-8 h-8 text-te-black dark:text-te-white" />,
    title: "Ready to Scale",
    description: "Convex backend with real-time data sync and automatic scaling."
  }
];

export function FeaturesSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-te-gray-50 dark:bg-te-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-te-black dark:text-te-white mb-4 font-mono">
            Everything You Need
          </h2>
          <p className="text-xl text-te-gray-600 dark:text-te-gray-400 max-w-2xl mx-auto font-mono">
            A complete, production-ready boilerplate with all the modern tools and patterns you need.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <CardTitle className="font-mono">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="font-mono">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
import { Card, CardHeader, CardTitle, CardContent, Button } from '@/shared/ui';
import { Link } from 'react-router-dom';
import { CreditCard, Download, ExternalLink } from 'lucide-react';

export function BillingSettings() {
  const currentPlan = {
    name: 'Free Plan',
    price: '$0/month',
    features: ['Basic features', 'Up to 5 projects', 'Community support'],
  };

  const billingHistory = [
    { date: '2024-01-01', amount: '$0.00', status: 'Free Plan', invoice: null },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-mono flex items-center">
            <CreditCard className="w-5 h-5 mr-2" />
            Current Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-te-black dark:text-te-white font-mono">
                {currentPlan.name}
              </h3>
              <p className="text-te-gray-600 dark:text-te-gray-400 font-mono">
                {currentPlan.price}
              </p>
            </div>
            <Button asChild className="font-mono">
              <Link to="/pricing">
                Upgrade Plan
                <ExternalLink className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div>
            <h4 className="text-sm font-medium text-te-black dark:text-te-white font-mono mb-2">
              Plan Features:
            </h4>
            <ul className="space-y-1">
              {currentPlan.features.map((feature, index) => (
                <li key={index} className="text-sm text-te-gray-600 dark:text-te-gray-400 font-mono flex items-center">
                  <span className="w-2 h-2 bg-te-green rounded-full mr-2"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-mono">Payment Method</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <CreditCard className="w-12 h-12 text-te-gray-400 mx-auto mb-4" />
            <p className="text-te-gray-600 dark:text-te-gray-400 font-mono mb-4">
              No payment method on file
            </p>
            <Button variant="outline" className="font-mono">
              Add Payment Method
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-mono">Billing History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {billingHistory.map((item, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-te-gray-200 dark:border-te-gray-800 last:border-b-0">
                <div>
                  <p className="text-sm font-medium text-te-black dark:text-te-white font-mono">
                    {item.status}
                  </p>
                  <p className="text-sm text-te-gray-600 dark:text-te-gray-400 font-mono">
                    {item.date}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-te-black dark:text-te-white font-mono">
                    {item.amount}
                  </span>
                  {item.invoice && (
                    <Button variant="ghost" size="sm" className="font-mono">
                      <Download className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
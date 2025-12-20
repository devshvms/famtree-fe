import { Card, CardHeader, CardTitle, CardContent, CardFooter, Button } from '@shared/components';
import { Check } from 'lucide-react';

export const PricingPage = () => {
  const plans = [
    {
      name: 'Free Trial',
      price: '$0',
      period: '30 days',
      features: [
        'Up to 100 family members',
        'Up to 5 users',
        'Basic relationship tracking',
        'Event management',
        'Location hierarchy',
        'Email support',
      ],
      cta: 'Start Free Trial',
      highlighted: false,
    },
    {
      name: 'Family',
      price: '$9.99',
      period: 'per month',
      features: [
        'Up to 500 family members',
        'Up to 10 users',
        'Advanced relationship tracking',
        'Event management',
        'Location hierarchy',
        'Priority email support',
        'Data export',
        'Audit logs',
      ],
      cta: 'Get Started',
      highlighted: true,
    },
    {
      name: 'Extended Family',
      price: '$19.99',
      period: 'per month',
      features: [
        'Unlimited family members',
        'Unlimited users',
        'Advanced relationship tracking',
        'Event management',
        'Location hierarchy',
        '24/7 priority support',
        'Data export',
        'Audit logs',
        'Custom integrations',
        'Dedicated account manager',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">Simple, Transparent Pricing</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Choose the plan that's right for your family. All plans include core features.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <Card
            key={index}
            className={`relative ${plan.highlighted ? 'border-primary shadow-lg scale-105' : ''}`}
          >
            {plan.highlighted && (
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}
            
            <CardHeader>
              <CardTitle className="text-center">{plan.name}</CardTitle>
              <div className="text-center mt-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground ml-2">/ {plan.period}</span>
              </div>
            </CardHeader>
            
            <CardContent>
              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="h-5 w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            
            <CardFooter>
              <Button
                variant={plan.highlighted ? 'primary' : 'outline'}
                className="w-full"
              >
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Can I change plans later?</h3>
            <p className="text-muted-foreground">
              Yes, you can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">What happens after the free trial?</h3>
            <p className="text-muted-foreground">
              Your account will be downgraded to read-only access. You can upgrade to a paid plan at any time to continue editing.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Do you offer refunds?</h3>
            <p className="text-muted-foreground">
              Yes, we offer a 30-day money-back guarantee on all paid plans. Contact support for assistance.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Is my data safe?</h3>
            <p className="text-muted-foreground">
              Absolutely. We use enterprise-grade security with encryption, regular backups, and complete data isolation between tenants.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

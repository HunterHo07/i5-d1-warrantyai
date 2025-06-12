'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/Button';
import { AnimationUtils } from '../../lib/animations';

export const PricingSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isAnnual, setIsAnnual] = useState(true);

  useEffect(() => {
    if (sectionRef.current) {
      AnimationUtils.scrollReveal(sectionRef.current, {
        y: 80,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });
    }
  }, []);

  const plans = [
    {
      name: 'Free',
      description: 'Perfect for getting started',
      price: { monthly: 0, annual: 0 },
      popular: false,
      features: [
        'Up to 10 warranty items',
        'Basic receipt upload',
        'Simple reminders',
        'Mobile app access',
        'Email support',
      ],
      limitations: [
        'No AI extraction',
        'No 3D visualization',
        'Limited categories',
      ],
      cta: 'Get Started Free',
      color: 'neural',
    },
    {
      name: 'Pro',
      description: 'For individuals and families',
      price: { monthly: 9.99, annual: 7.99 },
      popular: true,
      features: [
        'Unlimited warranty items',
        'AI-powered extraction',
        'Smart reminders & alerts',
        '3D/AR visualization',
        'All product categories',
        'Auto-import from email',
        'Advanced analytics',
        'Priority support',
        'Export capabilities',
      ],
      limitations: [],
      cta: 'Start Pro Trial',
      color: 'primary',
    },
    {
      name: 'Family',
      description: 'For households and teams',
      price: { monthly: 19.99, annual: 15.99 },
      popular: false,
      features: [
        'Everything in Pro',
        'Up to 6 family members',
        'Shared warranty library',
        'Family dashboard',
        'Bulk import tools',
        'Advanced sharing controls',
        'Family notifications',
        'Dedicated support',
        'Custom categories',
      ],
      limitations: [],
      cta: 'Start Family Plan',
      color: 'accent',
    },
    {
      name: 'Business',
      description: 'For small businesses',
      price: { monthly: 49.99, annual: 39.99 },
      popular: false,
      features: [
        'Everything in Family',
        'Unlimited team members',
        'API access',
        'Custom integrations',
        'Advanced reporting',
        'White-label options',
        'SSO integration',
        'Dedicated account manager',
        'Custom training',
      ],
      limitations: [],
      cta: 'Contact Sales',
      color: 'cyber',
    },
  ];

  const handlePlanSelect = (planName: string) => {
    if (planName === 'Business') {
      // Simulate contact sales
      console.log('Contact sales for business plan');
      return;
    }
    window.location.href = `/sign-up?plan=${planName.toLowerCase()}`;
  };

  return (
    <section ref={sectionRef} className="section-padding bg-gradient-to-b from-neural-800 to-neural-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 neural-bg opacity-10"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl"></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-neural-300 max-w-3xl mx-auto mb-8">
            Choose the perfect plan for your warranty management needs. 
            Start free and upgrade as you grow.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-sm ${!isAnnual ? 'text-white' : 'text-neural-400'}`}>Monthly</span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                isAnnual ? 'bg-gradient-to-r from-primary-500 to-accent-500' : 'bg-neural-600'
              }`}
            >
              <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                isAnnual ? 'translate-x-8' : 'translate-x-1'
              }`}></div>
            </button>
            <span className={`text-sm ${isAnnual ? 'text-white' : 'text-neural-400'}`}>
              Annual
              <span className="ml-1 px-2 py-1 bg-cyber-500/20 text-cyber-400 text-xs rounded-full">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div 
              key={plan.name}
              className={`relative card-3d ${plan.popular ? 'ring-2 ring-primary-500 scale-105' : ''} group hover:scale-105 transition-all duration-300`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-primary-500 to-accent-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6">
                <h3 className={`text-2xl font-bold mb-2 ${
                  plan.color === 'primary' ? 'text-primary-400' :
                  plan.color === 'accent' ? 'text-accent-400' :
                  plan.color === 'cyber' ? 'text-cyber-400' :
                  'text-neural-300'
                }`}>
                  {plan.name}
                </h3>
                <p className="text-neural-400 text-sm">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="text-center mb-6">
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-white">
                    ${isAnnual ? plan.price.annual : plan.price.monthly}
                  </span>
                  {plan.price.monthly > 0 && (
                    <span className="text-neural-400 ml-1">/month</span>
                  )}
                </div>
                {isAnnual && plan.price.monthly > 0 && (
                  <div className="text-sm text-neural-400 mt-1">
                    Billed annually (${(plan.price.annual * 12).toFixed(2)}/year)
                  </div>
                )}
              </div>

              {/* Features */}
              <div className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      plan.color === 'primary' ? 'bg-primary-500' :
                      plan.color === 'accent' ? 'bg-accent-500' :
                      plan.color === 'cyber' ? 'bg-cyber-500' :
                      'bg-neural-500'
                    }`}></div>
                    <span className="text-neural-300 text-sm">{feature}</span>
                  </div>
                ))}
                
                {/* Limitations */}
                {plan.limitations.map((limitation, limitIndex) => (
                  <div key={limitIndex} className="flex items-center space-x-3 opacity-60">
                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                    <span className="text-red-400 text-sm line-through">{limitation}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <Button
                variant={plan.popular ? 'primary' : plan.color === 'cyber' ? 'cyber' : 'secondary'}
                size="lg"
                className="w-full"
                onClick={() => handlePlanSelect(plan.name)}
                glow={plan.popular}
              >
                {plan.cta}
              </Button>

              {/* Hover Effect */}
              <div className={`absolute bottom-0 left-0 w-full h-1 ${
                plan.color === 'primary' ? 'bg-gradient-to-r from-primary-500 to-primary-400' :
                plan.color === 'accent' ? 'bg-gradient-to-r from-accent-500 to-accent-400' :
                plan.color === 'cyber' ? 'bg-gradient-to-r from-cyber-500 to-cyber-400' :
                'bg-gradient-to-r from-neural-500 to-neural-400'
              } transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="card-3d">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gradient mb-4">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-primary-400 mb-2">
                  Can I change plans anytime?
                </h4>
                <p className="text-neural-300 text-sm">
                  Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-primary-400 mb-2">
                  Is there a free trial?
                </h4>
                <p className="text-neural-300 text-sm">
                  All paid plans come with a 14-day free trial. No credit card required to start.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-primary-400 mb-2">
                  What payment methods do you accept?
                </h4>
                <p className="text-neural-300 text-sm">
                  We accept all major credit cards, PayPal, and bank transfers for annual plans.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-lg font-semibold text-primary-400 mb-2">
                  Is my data secure?
                </h4>
                <p className="text-neural-300 text-sm">
                  Yes! We use bank-level encryption and never share your personal data with third parties.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-primary-400 mb-2">
                  Can I export my data?
                </h4>
                <p className="text-neural-300 text-sm">
                  Absolutely! You can export all your warranty data in multiple formats at any time.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-primary-400 mb-2">
                  Do you offer refunds?
                </h4>
                <p className="text-neural-300 text-sm">
                  We offer a 30-day money-back guarantee if you're not completely satisfied.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gradient mb-4">
            Ready to Never Miss a Warranty Again?
          </h3>
          <p className="text-lg text-neural-300 mb-8 max-w-2xl mx-auto">
            Join thousands of users who have already saved money and time with WarrantyAI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="xl" glow onClick={() => window.location.href = '/sign-up'}>
              Start Free Trial
            </Button>
            <Button variant="secondary" size="xl" onClick={() => window.location.href = '/demo'}>
              Schedule Demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

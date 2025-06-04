'use client';

import { useEffect, useRef, useState } from 'react';
import { animations } from '@/lib/gsap';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

const PricingSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef(null);
  const [isAnnual, setIsAnnual] = useState(false);

  useEffect(() => {
    // Title animation
    animations.scrollReveal(titleRef.current, {
      trigger: sectionRef.current,
      start: "top 80%"
    });

    // Cards stagger animation
    const pricingCards = cardsRef.current?.querySelectorAll('.pricing-card');
    if (pricingCards) {
      animations.scrollReveal(Array.from(pricingCards), {
        trigger: cardsRef.current,
        start: "top 70%",
        stagger: 0.2
      });
    }
  }, []);

  const plans = [
    {
      name: "Free",
      description: "Perfect for getting started",
      price: { monthly: 0, annual: 0 },
      badge: null,
      features: [
        "Manual receipt upload",
        "Up to 10 items tracked",
        "Basic warranty reminders",
        "Email notifications",
        "Mobile app access",
        "Basic dashboard"
      ],
      limitations: [
        "No AI extraction",
        "No auto-import",
        "Limited storage"
      ],
      cta: "Get Started Free",
      variant: "outline"
    },
    {
      name: "Pro",
      description: "For individuals and families",
      price: { monthly: 9.99, annual: 99.99 },
      badge: "Most Popular",
      features: [
        "AI-powered receipt scanning",
        "Unlimited items tracked",
        "Smart warranty reminders",
        "Auto-import from email",
        "Advanced notifications",
        "3D/AR inventory preview",
        "Claim assistant",
        "Priority support",
        "Export & sharing",
        "Multi-device sync"
      ],
      limitations: [],
      cta: "Start Pro Trial",
      variant: "primary"
    },
    {
      name: "Family",
      description: "For households with multiple users",
      price: { monthly: 14.99, annual: 149.99 },
      badge: "Best Value",
      features: [
        "Everything in Pro",
        "Up to 5 family members",
        "Shared warranty database",
        "Family notifications",
        "Household inventory",
        "Admin controls",
        "Bulk import tools",
        "Family reports",
        "Collaborative features"
      ],
      limitations: [],
      cta: "Try Family Plan",
      variant: "secondary"
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-bg-secondary relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-r from-ai-blue/20 to-ai-purple/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-ai-cyan/20 to-ai-pink/20 rounded-full blur-3xl animate-float animation-delay-200"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Simple <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8">
            Choose the plan that fits your needs. Start free and upgrade anytime.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-lg ${!isAnnual ? 'text-text-primary' : 'text-text-secondary'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isAnnual ? 'bg-ai-blue' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-lg ${isAnnual ? 'text-text-primary' : 'text-text-secondary'}`}>
              Annual
            </span>
            {isAnnual && (
              <span className="bg-ai-blue text-white px-2 py-1 rounded-full text-sm font-semibold">
                Save 17%
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div key={index} className="pricing-card">
              <Card 
                variant={plan.name === "Pro" ? "neon" : "glass"} 
                className={`p-8 h-full relative ${plan.name === "Pro" ? "scale-105" : ""}`}
                hover={false}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-ai-blue to-ai-purple text-white px-4 py-1 rounded-full text-sm font-semibold">
                      {plan.badge}
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-text-primary mb-2">{plan.name}</h3>
                  <p className="text-text-secondary mb-6">{plan.description}</p>
                  
                  {/* Price */}
                  <div className="mb-6">
                    <div className="flex items-baseline justify-center">
                      <span className="text-5xl font-bold text-gradient">
                        ${isAnnual ? plan.price.annual : plan.price.monthly}
                      </span>
                      {plan.price.monthly > 0 && (
                        <span className="text-text-secondary ml-2">
                          /{isAnnual ? 'year' : 'month'}
                        </span>
                      )}
                    </div>
                    {isAnnual && plan.price.monthly > 0 && (
                      <p className="text-sm text-text-secondary mt-2">
                        ${(plan.price.annual / 12).toFixed(2)}/month billed annually
                      </p>
                    )}
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-ai-blue mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-text-secondary">{feature}</span>
                    </div>
                  ))}
                  
                  {/* Limitations */}
                  {plan.limitations.map((limitation, limitIndex) => (
                    <div key={limitIndex} className="flex items-start space-x-3">
                      <svg className="w-5 h-5 text-gray-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                      <span className="text-gray-500">{limitation}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <div className="mt-auto">
                  <Button 
                    variant={plan.variant} 
                    className="w-full"
                    size="lg"
                  >
                    {plan.cta}
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* Enterprise Section */}
        <div className="mt-16 text-center">
          <Card variant="glass" className="p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Need something more?
            </h3>
            <p className="text-text-secondary mb-6">
              For businesses, property managers, or organizations with special requirements, 
              we offer custom enterprise solutions with API access, bulk management tools, 
              and dedicated support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline">
                Contact Sales
              </Button>
              <Button variant="ghost">
                View Enterprise Features
              </Button>
            </div>
          </Card>
        </div>

        {/* FAQ Teaser */}
        <div className="mt-16 text-center">
          <p className="text-text-secondary mb-4">
            Questions about our pricing?
          </p>
          <Button variant="ghost" className="text-ai-blue hover:text-ai-cyan">
            View FAQ →
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

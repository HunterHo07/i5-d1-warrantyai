'use client';

import { useEffect, useRef } from 'react';
import { animations } from '@/lib/gsap';
import { FeatureCard } from '@/components/ui/Card';

const FeaturesSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    // Title animation
    animations.scrollReveal(titleRef.current, {
      trigger: sectionRef.current,
      start: "top 80%"
    });

    // Features stagger animation
    const featureCards = featuresRef.current?.querySelectorAll('.feature-card');
    if (featureCards) {
      animations.scrollReveal(Array.from(featureCards), {
        trigger: featuresRef.current,
        start: "top 70%",
        stagger: 0.2
      });
    }
  }, []);

  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      ),
      title: "AI Receipt Scanning",
      description: "Upload any receipt photo and our AI instantly extracts product details, warranty information, and purchase data with 95%+ accuracy."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 00-15 0v5h5l-5 5-5-5h5V7a9.5 9.5 0 0119 0v10z" />
        </svg>
      ),
      title: "Smart Reminders",
      description: "Never miss warranty expiration or service dates again. Get proactive notifications via email, SMS, or push notifications."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Unified Dashboard",
      description: "All your warranties, service schedules, and coverage information organized in one beautiful, easy-to-navigate dashboard."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: "Claim Assistant",
      description: "Step-by-step guidance through warranty claims with auto-filled forms, document preparation, and success optimization tips."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      title: "Product Recognition",
      description: "Advanced computer vision identifies products from photos, automatically filling in brand, model, serial numbers, and specifications."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
        </svg>
      ),
      title: "Multi-Category Support",
      description: "Track warranties for electronics, appliances, vehicles, home items, and even food freshness dates - all in one place."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Instant Sync",
      description: "Real-time synchronization across all your devices. Access your warranty information anywhere, anytime, on any device."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Secure & Private",
      description: "Bank-level encryption protects your data. Your warranty information stays private and secure with optional local storage."
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 0h10m-10 0a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V6a2 2 0 00-2-2M9 12h6m-6 4h6" />
        </svg>
      ),
      title: "Export & Share",
      description: "Export warranty documents, generate reports, and share information with family members or service providers when needed."
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-bg-primary relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Animated SVG Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor:'#00D4FF', stopOpacity:0.1}} />
                <stop offset="100%" style={{stopColor:'#8B5CF6', stopOpacity:0.1}} />
              </linearGradient>
            </defs>
            <circle cx="200" cy="200" r="100" fill="url(#grad1)" className="animate-pulse">
              <animateTransform
                attributeName="transform"
                attributeType="XML"
                type="rotate"
                from="0 200 200"
                to="360 200 200"
                dur="20s"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx="800" cy="300" r="150" fill="url(#grad1)" className="animate-pulse animation-delay-200">
              <animateTransform
                attributeName="transform"
                attributeType="XML"
                type="rotate"
                from="0 800 300"
                to="-360 800 300"
                dur="25s"
                repeatCount="indefinite"
              />
            </circle>
            <circle cx="300" cy="800" r="80" fill="url(#grad1)" className="animate-pulse animation-delay-400">
              <animateTransform
                attributeName="transform"
                attributeType="XML"
                type="rotate"
                from="0 300 800"
                to="360 300 800"
                dur="15s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            Powerful <span className="text-gradient">Features</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Everything you need to never miss a warranty again, powered by cutting-edge AI and designed for real-world use.
          </p>
        </div>

        {/* Features Grid */}
        <div ref={featuresRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                className="h-full hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-text-primary mb-4">
              Ready to protect your investments?
            </h3>
            <p className="text-text-secondary mb-6">
              Join thousands of users who never miss a warranty again.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                Start Free Trial
              </button>
              <button className="btn-secondary">
                Watch Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

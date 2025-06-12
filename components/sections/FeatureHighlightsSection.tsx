'use client';

import React, { useEffect, useRef } from 'react';
import { Button } from '../ui/Button';
import { AnimationUtils } from '../../lib/animations';

export const FeatureHighlightsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (featuresRef.current) {
      const features = featuresRef.current.querySelectorAll('.feature-card');
      features.forEach((feature, index) => {
        AnimationUtils.scrollReveal(feature, {
          y: 100,
          duration: 0.8,
          delay: index * 0.2,
          scrollTrigger: {
            trigger: feature,
            start: 'top 85%',
          },
        });
      });
    }
  }, []);

  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Extraction',
      description: 'Upload receipts, photos, or emails. Our advanced AI instantly extracts product information, warranty terms, and expiration dates with 99% accuracy.',
      demo: 'receipt-upload',
      color: 'primary',
    },
    {
      icon: '📱',
      title: 'Smart Reminders',
      description: 'Never miss another warranty claim. Get proactive alerts before expiration, service reminders, and maintenance schedules.',
      demo: 'reminder-system',
      color: 'accent',
    },
    {
      icon: '🏠',
      title: '3D/AR Inventory',
      description: 'Visualize your items room-by-room with 3D models and AR overlay for real-world identification and organization.',
      demo: '3d-visualization',
      color: 'cyber',
    },
    {
      icon: '🔒',
      title: 'Ownership Proof',
      description: 'Blockchain-verified ownership records with privacy-first documentation for claims, resale, and insurance purposes.',
      demo: 'ownership-verification',
      color: 'primary',
    },
    {
      icon: '📊',
      title: 'Analytics Dashboard',
      description: 'Track warranty values, expiration timelines, and savings. Get insights into your ownership patterns and recommendations.',
      demo: 'analytics-view',
      color: 'accent',
    },
    {
      icon: '🌐',
      title: 'Universal Coverage',
      description: 'From electronics and appliances to vehicles and food freshness - manage everything in one unified platform.',
      demo: 'category-showcase',
      color: 'cyber',
    },
  ];

  const handleDemoClick = (demoType: string) => {
    window.location.href = `/demo?feature=${demoType}`;
  };

  return (
    <section className="section-padding bg-gradient-to-b from-neural-800 to-neural-900 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 neural-bg opacity-10"></div>
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyber-500/3 rounded-full blur-3xl"></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            Powerful Features
          </h2>
          <p className="text-xl text-neural-300 max-w-3xl mx-auto mb-8">
            Experience the future of warranty management with AI-powered automation, 
            beautiful visualization, and comprehensive coverage.
          </p>
          <div className="flex justify-center">
            <Button variant="secondary" size="lg" onClick={() => window.location.href = '/demo'}>
              Explore All Features
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div ref={featuresRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="feature-card card-3d group cursor-pointer"
              onClick={() => handleDemoClick(feature.demo)}
            >
              {/* Feature Icon */}
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>

              {/* Feature Content */}
              <h3 className={`text-xl font-semibold mb-4 ${
                feature.color === 'primary' ? 'text-primary-400' :
                feature.color === 'accent' ? 'text-accent-400' :
                'text-cyber-400'
              }`}>
                {feature.title}
              </h3>
              
              <p className="text-neural-300 leading-relaxed mb-6">
                {feature.description}
              </p>

              {/* Interactive Demo Button */}
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className={`w-full ${
                    feature.color === 'primary' ? 'border-primary-500 text-primary-400 hover:bg-primary-500' :
                    feature.color === 'accent' ? 'border-accent-500 text-accent-400 hover:bg-accent-500' :
                    'border-cyber-500 text-cyber-400 hover:bg-cyber-500'
                  }`}
                >
                  Try Demo
                </Button>
              </div>

              {/* Hover Effect Indicator */}
              <div className={`absolute bottom-0 left-0 w-full h-1 ${
                feature.color === 'primary' ? 'bg-gradient-to-r from-primary-500 to-primary-400' :
                feature.color === 'accent' ? 'bg-gradient-to-r from-accent-500 to-accent-400' :
                'bg-gradient-to-r from-cyber-500 to-cyber-400'
              } transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
            </div>
          ))}
        </div>

        {/* Feature Comparison */}
        <div className="card-3d">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gradient mb-4">
              Why Choose WarrantyAI?
            </h3>
            <p className="text-neural-300">
              See how we compare to traditional warranty management methods
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Traditional Method */}
            <div className="text-center">
              <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📄</span>
              </div>
              <h4 className="text-lg font-semibold text-red-400 mb-3">Traditional</h4>
              <ul className="space-y-2 text-sm text-neural-400">
                <li>• Paper receipts get lost</li>
                <li>• Manual organization</li>
                <li>• Forgotten expiration dates</li>
                <li>• Time-consuming searches</li>
                <li>• No visual organization</li>
              </ul>
            </div>

            {/* Basic Apps */}
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📱</span>
              </div>
              <h4 className="text-lg font-semibold text-yellow-400 mb-3">Basic Apps</h4>
              <ul className="space-y-2 text-sm text-neural-400">
                <li>• Limited AI features</li>
                <li>• Basic reminders only</li>
                <li>• No 3D visualization</li>
                <li>• Single category focus</li>
                <li>• Poor user experience</li>
              </ul>
            </div>

            {/* WarrantyAI */}
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚀</span>
              </div>
              <h4 className="text-lg font-semibold text-gradient mb-3">WarrantyAI</h4>
              <ul className="space-y-2 text-sm text-cyber-400">
                <li>• Advanced AI extraction</li>
                <li>• Smart predictive alerts</li>
                <li>• 3D/AR visualization</li>
                <li>• Universal coverage</li>
                <li>• Futuristic experience</li>
              </ul>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-8">
            <Button variant="primary" size="lg" glow onClick={() => window.location.href = '/demo'}>
              Experience the Difference
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureHighlightsSection;

'use client';

import React, { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Card from '@/components/ui/Card';
import { 
  Scan, 
  Bell, 
  Shield, 
  Brain, 
  Smartphone, 
  Home, 
  Car, 
  FileText,
  Eye,
  Zap,
  Globe,
  Lock
} from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const features = [
    {
      icon: Scan,
      title: 'Smart Receipt Scanning',
      description: 'AI-powered receipt scanning that automatically extracts warranty information, product details, and purchase dates with 95% accuracy.',
      color: 'from-blue-500 to-cyan-500',
      demo: 'scanner'
    },
    {
      icon: Bell,
      title: 'Intelligent Reminders',
      description: 'Never miss a warranty expiration again. Get smart notifications 30, 7, and 1 day before your warranties expire.',
      color: 'from-purple-500 to-pink-500',
      demo: 'reminders'
    },
    {
      icon: Brain,
      title: 'AI Assistant',
      description: 'Chat with our AI to get instant help with warranty claims, product information, and maintenance schedules.',
      color: 'from-green-500 to-emerald-500',
      demo: 'ai-chat'
    },
    {
      icon: Shield,
      title: '3D Inventory Viewer',
      description: 'Visualize your warranties in stunning 3D environments. See your items room by room with AR-like precision.',
      color: 'from-orange-500 to-red-500',
      demo: '3d-inventory'
    },
    {
      icon: FileText,
      title: 'Claim Management',
      description: 'Streamlined warranty claim process with guided assistance, document management, and status tracking.',
      color: 'from-indigo-500 to-purple-500',
      demo: 'claims'
    },
    {
      icon: Eye,
      title: 'Real-time Tracking',
      description: 'Monitor all your warranties in real-time with live status updates, value tracking, and expiration alerts.',
      color: 'from-teal-500 to-blue-500',
      demo: 'tracking'
    }
  ];

  const categories = [
    {
      icon: Smartphone,
      title: 'Electronics',
      description: 'Phones, laptops, TVs, headphones, and all your tech gadgets',
      items: ['iPhone 15 Pro', 'MacBook Pro', 'Samsung TV', 'AirPods Pro'],
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Home,
      title: 'Home Appliances',
      description: 'Kitchen appliances, HVAC systems, smart home devices',
      items: ['Dyson Vacuum', 'KitchenAid Mixer', 'Nest Thermostat', 'Ring Doorbell'],
      color: 'from-green-500 to-blue-600'
    },
    {
      icon: Car,
      title: 'Automotive',
      description: 'Cars, motorcycles, parts, and automotive accessories',
      items: ['Tesla Model 3', 'BMW X5', 'Michelin Tires', 'Garmin GPS'],
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: Globe,
      title: 'Everything Else',
      description: 'Furniture, tools, sports equipment, and more',
      items: ['Herman Miller Chair', 'DeWalt Drill', 'Peloton Bike', 'Weber Grill'],
      color: 'from-purple-500 to-pink-600'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = sectionRef.current?.querySelectorAll('.feature-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="features" 
      className="py-20 bg-gradient-to-b from-background to-surface relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/5 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center animate-glow">
              <Zap className="w-6 h-6 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            Powerful Features
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Everything you need to manage your warranties like a pro. From AI-powered scanning to 3D visualization, we've got you covered.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                variant="glass"
                className={cn(
                  'feature-card opacity-0 translate-y-8 transition-all duration-700',
                  'hover:scale-105 cursor-pointer group'
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="p-6">
                  <div className={cn(
                    'w-12 h-12 rounded-xl flex items-center justify-center mb-4',
                    `bg-gradient-to-br ${feature.color}`,
                    'group-hover:scale-110 transition-transform duration-300'
                  )}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-3 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-primary text-sm font-medium group-hover:translate-x-2 transition-transform">
                    Try Demo →
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Categories Section */}
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
            Track Everything You Own
          </h3>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            From electronics to home appliances, vehicles to furniture - manage warranties for all your valuable possessions in one place.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={index}
                variant="default"
                className={cn(
                  'feature-card opacity-0 translate-y-8 transition-all duration-700',
                  'hover:scale-105 group'
                )}
                style={{ transitionDelay: `${(index + 6) * 100}ms` }}
              >
                <div className="p-6">
                  <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center mb-4',
                    `bg-gradient-to-br ${category.color}`,
                    'group-hover:scale-110 transition-transform duration-300'
                  )}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors">
                    {category.title}
                  </h4>
                  <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                    {category.description}
                  </p>
                  <div className="space-y-1">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center text-xs text-text-secondary">
                        <div className="w-1 h-1 bg-primary rounded-full mr-2" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Security & Privacy */}
        <div className="mt-20 text-center">
          <div className="max-w-4xl mx-auto glass rounded-2xl p-8 border border-border/50">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center animate-glow">
                <Lock className="w-8 h-8 text-white" />
              </div>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold gradient-text mb-4">
              Your Data is Safe & Secure
            </h3>
            <p className="text-lg text-text-secondary mb-6 leading-relaxed">
              We use enterprise-grade encryption and privacy-first design. Your warranty data stays on your device with optional cloud backup that you control.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span className="text-text-secondary">End-to-End Encryption</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span className="text-text-secondary">GDPR Compliant</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span className="text-text-secondary">No Data Selling</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
};

export default FeaturesSection;

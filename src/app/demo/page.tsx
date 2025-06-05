'use client';

import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MatrixBackground from '@/components/effects/MatrixBackground';
import DemoSection from '@/components/features/DemoSection';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { 
  Scan, 
  Eye, 
  Brain, 
  Shield, 
  Play, 
  ArrowLeft,
  Zap,
  Sparkles
} from 'lucide-react';

export default function DemoPage() {
  const [selectedDemo, setSelectedDemo] = useState<string | null>(null);

  const demos = [
    {
      id: 'receipt-scanner',
      title: 'AI Receipt Scanner',
      description: 'Upload receipts and watch AI extract warranty information with 95% accuracy',
      icon: Scan,
      color: 'from-blue-500 to-cyan-500',
      features: ['OCR Text Recognition', 'Product Identification', 'Warranty Detection', 'Smart Categorization'],
      preview: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&h=400&fit=crop'
    },
    {
      id: 'smart-dashboard',
      title: 'Smart Dashboard',
      description: 'Comprehensive warranty management with real-time tracking and insights',
      icon: Eye,
      color: 'from-purple-500 to-pink-500',
      features: ['Real-time Tracking', 'Expiration Alerts', 'Value Analytics', 'Category Filtering'],
      preview: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop'
    },
    {
      id: 'ai-assistant',
      title: 'AI Chat Assistant',
      description: 'Intelligent warranty assistant for claims, reminders, and product information',
      icon: Brain,
      color: 'from-green-500 to-emerald-500',
      features: ['Natural Language Processing', 'Claim Guidance', 'Product Lookup', '24/7 Availability'],
      preview: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=400&fit=crop'
    },
    {
      id: '3d-inventory',
      title: '3D Inventory Viewer',
      description: 'Visualize your warranties in stunning 3D environments with AR-like precision',
      icon: Shield,
      color: 'from-orange-500 to-red-500',
      features: ['3D Visualization', 'Room Mapping', 'AR Integration', 'Interactive Controls'],
      preview: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop'
    }
  ];

  if (selectedDemo) {
    const demo = demos.find(d => d.id === selectedDemo);
    if (!demo) return null;

    return (
      <div className="min-h-screen bg-background relative">
        <MatrixBackground opacity={0.03} speed={0.3} density={0.4} />
        <Header />
        
        <main className="relative z-10 pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            {/* Back Button */}
            <Button 
              variant="ghost" 
              onClick={() => setSelectedDemo(null)}
              className="mb-8"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Demos
            </Button>

            {/* Demo Header */}
            <div className="text-center mb-12">
              <div className="flex justify-center mb-6">
                <div className={cn(
                  'w-16 h-16 rounded-2xl flex items-center justify-center animate-glow',
                  `bg-gradient-to-br ${demo.color}`
                )}>
                  <demo.icon className="w-8 h-8 text-white" />
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
                {demo.title}
              </h1>
              <p className="text-xl text-text-secondary max-w-3xl mx-auto">
                {demo.description}
              </p>
            </div>

            {/* Interactive Demo */}
            <DemoSection />
          </div>
        </main>
        
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
      <MatrixBackground opacity={0.05} speed={0.5} density={0.6} />
      <Header />
      
      <main className="relative z-10 pt-20">
        {/* Hero Section */}
        <section className="py-20 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center animate-glow">
                <Play className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">
              Interactive Demos
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-12">
              Experience the full power of WarrantyAI with our interactive demos. Try each feature and see how easy warranty management can be.
            </p>

            {/* Demo Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
              {[
                { value: '95%', label: 'AI Accuracy' },
                { value: '2.3s', label: 'Scan Speed' },
                { value: '24/7', label: 'AI Support' },
                { value: '∞', label: 'Warranties' },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Demo Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {demos.map((demo, index) => {
                const Icon = demo.icon;
                return (
                  <Card
                    key={demo.id}
                    variant="glass"
                    className="group cursor-pointer hover:scale-105 transition-all duration-300"
                    onClick={() => setSelectedDemo(demo.id)}
                  >
                    <div className="aspect-video overflow-hidden rounded-t-xl">
                      <img
                        src={demo.preview}
                        alt={demo.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center space-x-3">
                          <div className={cn(
                            'w-12 h-12 rounded-xl flex items-center justify-center',
                            `bg-gradient-to-br ${demo.color}`
                          )}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold text-white">
                              {demo.title}
                            </h3>
                            <div className="flex items-center space-x-2">
                              <Play className="w-4 h-4 text-primary" />
                              <span className="text-sm text-primary font-medium">
                                Try Interactive Demo
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <p className="text-text-secondary mb-4 leading-relaxed">
                        {demo.description}
                      </p>
                      
                      <div className="space-y-2 mb-6">
                        {demo.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-2">
                            <Sparkles className="w-3 h-3 text-primary" />
                            <span className="text-sm text-text-secondary">{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      <Button 
                        variant="primary" 
                        className="w-full group-hover:shadow-glow"
                        onClick={() => setSelectedDemo(demo.id)}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Launch Demo
                        <Zap className="w-4 h-4 ml-2 group-hover:animate-pulse" />
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass rounded-2xl p-8 border border-border/50">
              <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-text-secondary mb-8">
                Join thousands of users who never miss a warranty again. Start protecting your purchases today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" size="lg">
                  <Zap className="w-5 h-5 mr-2" />
                  Start Free Trial
                </Button>
                <Button variant="outline" size="lg">
                  View Pricing
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

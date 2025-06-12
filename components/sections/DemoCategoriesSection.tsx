'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '../ui/Button';
import { AnimationUtils } from '../../lib/animations';

export const DemoCategoriesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const categories = [
    {
      id: 'electronics',
      title: 'Electronics',
      icon: '📱',
      color: 'primary',
      description: 'Smartphones, laptops, TVs, gaming consoles, and smart home devices',
      items: [
        { name: 'iPhone 15 Pro', warranty: '1 year', value: '$1,199', status: 'active' },
        { name: 'MacBook Pro M3', warranty: '3 years', value: '$2,499', status: 'active' },
        { name: 'Samsung 65" QLED', warranty: '2 years', value: '$1,899', status: 'expiring' },
        { name: 'PlayStation 5', warranty: '1 year', value: '$499', status: 'expired' },
      ],
      demoFeatures: ['AI Receipt Scanning', 'Serial Number Detection', 'Warranty Lookup'],
    },
    {
      id: 'home',
      title: 'Home Appliances',
      icon: '🏠',
      color: 'accent',
      description: 'Refrigerators, washing machines, HVAC systems, and kitchen appliances',
      items: [
        { name: 'Samsung Refrigerator', warranty: '10 years', value: '$2,299', status: 'active' },
        { name: 'LG Washing Machine', warranty: '5 years', value: '$899', status: 'active' },
        { name: 'Dyson Air Purifier', warranty: '2 years', value: '$549', status: 'expiring' },
        { name: 'KitchenAid Mixer', warranty: '1 year', value: '$379', status: 'active' },
      ],
      demoFeatures: ['Service Reminders', 'Filter Replacements', 'Maintenance Tracking'],
    },
    {
      id: 'vehicles',
      title: 'Vehicles',
      icon: '🚗',
      color: 'cyber',
      description: 'Cars, motorcycles, maintenance schedules, and automotive accessories',
      items: [
        { name: '2024 Tesla Model 3', warranty: '4 years', value: '$42,990', status: 'active' },
        { name: 'Honda Civic 2023', warranty: '3 years', value: '$24,650', status: 'active' },
        { name: 'Michelin Tires', warranty: '6 years', value: '$800', status: 'expiring' },
        { name: 'Garmin GPS', warranty: '1 year', value: '$299', status: 'expired' },
      ],
      demoFeatures: ['Maintenance Schedules', 'Oil Change Reminders', 'Inspection Tracking'],
    },
    {
      id: 'consumables',
      title: 'Food & Consumables',
      icon: '🥗',
      color: 'primary',
      description: 'Food freshness, supplements, cosmetics, and perishable items',
      items: [
        { name: 'Organic Milk', warranty: '7 days', value: '$4.99', status: 'expiring' },
        { name: 'Vitamin D3', warranty: '2 years', value: '$19.99', status: 'active' },
        { name: 'Face Cream', warranty: '18 months', value: '$89.99', status: 'active' },
        { name: 'Protein Powder', warranty: '1 year', value: '$49.99', status: 'expiring' },
      ],
      demoFeatures: ['Expiration Alerts', 'Freshness Tracking', 'Replacement Reminders'],
    },
  ];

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

  const handleCategoryChange = (index: number) => {
    setActiveCategory(index);
    setIsPlaying(true);
    
    // Simulate demo animation
    setTimeout(() => {
      setIsPlaying(false);
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-cyber-400';
      case 'expiring': return 'text-yellow-400';
      case 'expired': return 'text-red-400';
      default: return 'text-neural-400';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'active': return 'bg-cyber-500/20 border-cyber-500/30';
      case 'expiring': return 'bg-yellow-500/20 border-yellow-500/30';
      case 'expired': return 'bg-red-500/20 border-red-500/30';
      default: return 'bg-neural-500/20 border-neural-500/30';
    }
  };

  const currentCategory = categories[activeCategory];

  return (
    <section ref={sectionRef} className="section-padding bg-gradient-to-b from-neural-900 to-neural-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 neural-bg opacity-20"></div>
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            Demo Categories
          </h2>
          <p className="text-xl text-neural-300 max-w-3xl mx-auto">
            See WarrantyAI in action across different product categories. 
            Click on any category to see a live demo simulation.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(index)}
              className={`flex items-center space-x-3 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeCategory === index
                  ? `bg-gradient-to-r ${
                      category.color === 'primary' ? 'from-primary-500 to-primary-400' :
                      category.color === 'accent' ? 'from-accent-500 to-accent-400' :
                      'from-cyber-500 to-cyber-400'
                    } text-white shadow-lg`
                  : 'bg-neural-800/50 text-neural-300 hover:bg-neural-700/50 border border-neural-600/30'
              }`}
            >
              <span className="text-xl">{category.icon}</span>
              <span>{category.title}</span>
            </button>
          ))}
        </div>

        {/* Demo Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Category Info */}
          <div className="space-y-6">
            <div className="card-3d">
              <div className="flex items-center space-x-4 mb-6">
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center text-2xl ${
                  currentCategory.color === 'primary' ? 'bg-gradient-to-br from-primary-500 to-primary-400' :
                  currentCategory.color === 'accent' ? 'bg-gradient-to-br from-accent-500 to-accent-400' :
                  'bg-gradient-to-br from-cyber-500 to-cyber-400'
                }`}>
                  {currentCategory.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gradient">{currentCategory.title}</h3>
                  <p className="text-neural-300">{currentCategory.description}</p>
                </div>
              </div>

              {/* Demo Features */}
              <div className="space-y-3">
                <h4 className="text-lg font-semibold text-primary-400">Demo Features:</h4>
                {currentCategory.demoFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${
                      currentCategory.color === 'primary' ? 'bg-primary-500' :
                      currentCategory.color === 'accent' ? 'bg-accent-500' :
                      'bg-cyber-500'
                    } ${isPlaying ? 'animate-pulse' : ''}`}></div>
                    <span className="text-neural-300">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Demo Action */}
              <div className="mt-6 space-y-3">
                <Button
                  variant={currentCategory.color === 'primary' ? 'primary' : currentCategory.color === 'accent' ? 'secondary' : 'cyber'}
                  size="lg"
                  className="w-full"
                  onClick={() => handleCategoryChange(activeCategory)}
                >
                  {isPlaying ? 'Running Demo...' : 'Start Demo'}
                </Button>
                <Button
                  variant="ghost"
                  size="md"
                  className="w-full"
                  onClick={() => window.location.href = `/demo?category=${currentCategory.id}`}
                >
                  Try Full Demo
                </Button>
              </div>
            </div>
          </div>

          {/* Demo Simulation */}
          <div className="space-y-6">
            <div className="card-3d">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-xl font-semibold text-primary-400">Live Demo Simulation</h4>
                <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  isPlaying ? 'bg-cyber-500/20 text-cyber-400' : 'bg-neural-600/20 text-neural-400'
                }`}>
                  {isPlaying ? 'PROCESSING' : 'READY'}
                </div>
              </div>

              {/* Simulated Items */}
              <div className="space-y-3">
                {currentCategory.items.map((item, index) => (
                  <div 
                    key={index}
                    className={`p-4 rounded-lg border transition-all duration-300 ${
                      isPlaying && index === 0 ? 'bg-primary-500/10 border-primary-500/30 animate-pulse' : 
                      getStatusBg(item.status)
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h5 className="font-semibold text-white">{item.name}</h5>
                        <p className="text-sm text-neural-400">Warranty: {item.warranty}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-white">{item.value}</div>
                        <div className={`text-xs font-semibold ${getStatusColor(item.status)}`}>
                          {item.status.toUpperCase()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Processing Indicator */}
              {isPlaying && (
                <div className="mt-6 p-4 bg-primary-500/10 border border-primary-500/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 bg-primary-500 rounded-full animate-pulse"></div>
                    <span className="text-primary-400">AI processing warranty information...</span>
                  </div>
                  <div className="mt-3 w-full bg-neural-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="card-3d text-center">
                <div className="text-2xl font-bold text-primary-400">
                  {currentCategory.items.filter(item => item.status === 'active').length}
                </div>
                <div className="text-sm text-neural-400">Active Warranties</div>
              </div>
              <div className="card-3d text-center">
                <div className="text-2xl font-bold text-yellow-400">
                  {currentCategory.items.filter(item => item.status === 'expiring').length}
                </div>
                <div className="text-sm text-neural-400">Expiring Soon</div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Button variant="primary" size="xl" glow onClick={() => window.location.href = '/demo'}>
            Try Full Demo Experience
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DemoCategoriesSection;

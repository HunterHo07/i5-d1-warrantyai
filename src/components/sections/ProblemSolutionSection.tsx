'use client';

import React, { useEffect, useRef } from 'react';
import { AnimationUtils } from '@/lib/animations';

export const ProblemSolutionSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const problemRef = useRef<HTMLDivElement>(null);
  const solutionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (problemRef.current) {
      AnimationUtils.scrollReveal(problemRef.current, {
        y: 80,
        duration: 1,
        scrollTrigger: {
          trigger: problemRef.current,
          start: 'top 80%',
        },
      });
    }

    if (solutionRef.current) {
      AnimationUtils.scrollReveal(solutionRef.current, {
        y: 80,
        duration: 1,
        delay: 0.3,
        scrollTrigger: {
          trigger: solutionRef.current,
          start: 'top 80%',
        },
      });
    }
  }, []);

  const problemStats = [
    { stat: '73%', description: 'of consumers lose receipts within 6 months' },
    { stat: '$2,400', description: 'average annual loss from missed warranty claims' },
    { stat: '25+', description: 'warranted items in average household' },
    { stat: '68%', description: 'forget warranty expiration dates' },
  ];

  const solutionFeatures = [
    {
      icon: '🤖',
      title: 'AI-Powered Extraction',
      description: 'Upload receipts, photos, or emails. Our AI instantly extracts product info, warranty terms, and expiration dates.',
    },
    {
      icon: '📱',
      title: 'Smart Reminders',
      description: 'Never miss another warranty claim. Get proactive alerts before expiration and service reminders.',
    },
    {
      icon: '🏠',
      title: '3D/AR Inventory',
      description: 'Visualize your items room-by-room with 3D models and AR overlay for real-world identification.',
    },
    {
      icon: '🔒',
      title: 'Ownership Proof',
      description: 'Blockchain-verified ownership records with privacy-first documentation for claims and resale.',
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-neural-900 to-neural-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 neural-bg opacity-20"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-6">
            The Warranty Problem
          </h2>
          <p className="text-xl text-neural-300 max-w-3xl mx-auto">
            Millions of people lose money every year due to poor warranty management. 
            We're here to change that with intelligent automation.
          </p>
        </div>

        {/* Problem Section */}
        <div ref={problemRef} className="mb-20">
          <div className="card-3d mb-12">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-red-400 mb-4">The Current Reality</h3>
              <p className="text-lg text-neural-300">
                People are losing thousands of dollars because warranty management is broken
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {problemStats.map((item, index) => (
                <div 
                  key={index}
                  className="text-center p-6 bg-gradient-to-br from-red-500/20 to-red-600/10 rounded-lg border border-red-500/30"
                >
                  <div className="text-3xl font-bold text-red-400 mb-2">{item.stat}</div>
                  <div className="text-sm text-neural-300">{item.description}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Pain Points */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-red-400">Common Pain Points:</h4>
              <ul className="space-y-3">
                {[
                  'Lost or damaged physical receipts',
                  'Forgotten warranty expiration dates',
                  'Complex claim processes',
                  'No centralized tracking system',
                  'Manual organization chaos',
                ].map((pain, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-neural-300">{pain}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-red-400">The Cost:</h4>
              <ul className="space-y-3">
                {[
                  'Missed warranty claims worth thousands',
                  'Unnecessary replacement purchases',
                  'Time wasted searching for documents',
                  'Stress from disorganization',
                  'Lost resale value without proof',
                ].map((cost, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-neural-300">{cost}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Solution Section */}
        <div ref={solutionRef}>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gradient mb-4">Our Smart Solution</h3>
            <p className="text-lg text-neural-300 max-w-2xl mx-auto">
              WarrantyAI transforms warranty management with AI, automation, and beautiful visualization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {solutionFeatures.map((feature, index) => (
              <div 
                key={index}
                className="card-3d group hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-semibold text-primary-400 mb-3">{feature.title}</h4>
                <p className="text-neural-300 leading-relaxed">{feature.description}</p>
                
                {/* Interactive Demo Button */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => window.location.href = '/demo'}
                    className="w-full px-4 py-2 bg-primary-500/20 border border-primary-500/50 rounded-lg text-primary-400 hover:bg-primary-500 hover:text-white transition-all duration-300"
                  >
                    Try This Feature
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Value Proposition */}
          <div className="card-3d text-center">
            <h4 className="text-2xl font-bold text-gradient mb-6">The WarrantyAI Advantage</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-cyber-400 mb-2">10x</div>
                <div className="text-sm text-neural-300">Faster warranty tracking</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-400 mb-2">99%</div>
                <div className="text-sm text-neural-300">Accuracy in AI extraction</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent-400 mb-2">$2,400</div>
                <div className="text-sm text-neural-300">Average savings per year</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;

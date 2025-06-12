'use client';

import React, { useEffect, useRef } from 'react';
import { AnimationUtils } from '../../lib/animations';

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
    <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-slate-900 opacity-20"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">
            The Warranty Problem
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Millions of people lose money every year due to poor warranty management. 
            We're here to change that with intelligent automation.
          </p>
        </div>

        {/* Problem Section */}
        <div ref={problemRef} className="mb-20">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 mb-12">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold text-red-400 mb-4">The Current Reality</h3>
              <p className="text-lg text-gray-300">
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
                  <div className="text-sm text-gray-300">{item.description}</div>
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
                    <span className="text-gray-300">{pain}</span>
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
                    <span className="text-gray-300">{cost}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Solution Section */}
        <div ref={solutionRef}>
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">Our Smart Solution</h3>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              WarrantyAI transforms warranty management with AI, automation, and beautiful visualization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {solutionFeatures.map((feature, index) => (
              <div 
                key={index}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 group hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-semibold text-blue-400 mb-3">{feature.title}</h4>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                
                {/* Interactive Demo Button */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => window.location.href = '/demo'}
                    className="w-full px-4 py-2 bg-blue-500/20 border border-blue-500/50 rounded-lg text-blue-400 hover:bg-blue-500 hover:text-white transition-all duration-300"
                  >
                    Try This Feature
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Value Proposition */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 text-center">
            <h4 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6">The WarrantyAI Advantage</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-cyan-400 mb-2">10x</div>
                <div className="text-sm text-gray-300">Faster warranty tracking</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-400 mb-2">99%</div>
                <div className="text-sm text-gray-300">Accuracy in AI extraction</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">$2,400</div>
                <div className="text-sm text-gray-300">Average savings per year</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;

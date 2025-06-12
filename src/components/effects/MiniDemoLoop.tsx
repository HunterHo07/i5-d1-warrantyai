'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';

interface MiniDemoLoopProps {
  isVisible: boolean;
  onClose: () => void;
}

export const MiniDemoLoop: React.FC<MiniDemoLoopProps> = ({ isVisible, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const demoSteps = [
    {
      title: 'Upload Receipt',
      description: 'Drag & drop or take a photo of your receipt',
      visual: '📄',
      action: 'Uploading...',
    },
    {
      title: 'AI Processing',
      description: 'Our AI extracts product and warranty information',
      visual: '🤖',
      action: 'Analyzing...',
    },
    {
      title: 'Smart Organization',
      description: 'Automatically categorized and added to your dashboard',
      visual: '📊',
      action: 'Organizing...',
    },
    {
      title: 'Proactive Reminders',
      description: 'Get alerts before your warranty expires',
      visual: '🔔',
      action: 'Setting reminders...',
    },
  ];

  useEffect(() => {
    if (isVisible && isPlaying) {
      const interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= demoSteps.length - 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 2000);

      return () => clearInterval(interval);
    }
  }, [isVisible, isPlaying, demoSteps.length]);

  const startDemo = () => {
    setCurrentStep(0);
    setIsPlaying(true);
  };

  const handleFullDemo = () => {
    window.location.href = '/demo';
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gradient-to-br from-neural-800 to-neural-900 rounded-2xl border border-primary-500/30 max-w-2xl w-full p-8 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 bg-neural-700 rounded-full flex items-center justify-center text-neural-400 hover:text-white transition-colors duration-300"
        >
          ✕
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gradient mb-4">
            WarrantyAI in Action
          </h2>
          <p className="text-neural-300">
            See how easy it is to manage your warranties with AI
          </p>
        </div>

        {/* Demo Steps */}
        <div className="space-y-6 mb-8">
          {demoSteps.map((step, index) => (
            <div
              key={index}
              className={`flex items-center space-x-4 p-4 rounded-lg transition-all duration-500 ${
                currentStep === index && isPlaying
                  ? 'bg-primary-500/20 border border-primary-500/50 scale-105'
                  : currentStep > index
                  ? 'bg-cyber-500/10 border border-cyber-500/30'
                  : 'bg-neural-800/50 border border-neural-600/30'
              }`}
            >
              <div className={`text-4xl transition-transform duration-300 ${
                currentStep === index && isPlaying ? 'animate-bounce' : ''
              }`}>
                {step.visual}
              </div>
              <div className="flex-1">
                <h3 className={`font-semibold mb-1 ${
                  currentStep === index && isPlaying ? 'text-primary-400' :
                  currentStep > index ? 'text-cyber-400' : 'text-white'
                }`}>
                  {step.title}
                </h3>
                <p className="text-sm text-neural-300">{step.description}</p>
                {currentStep === index && isPlaying && (
                  <div className="mt-2 flex items-center space-x-2">
                    <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-primary-400">{step.action}</span>
                  </div>
                )}
              </div>
              {currentStep > index && (
                <div className="text-cyber-400 text-xl">✓</div>
              )}
            </div>
          ))}
        </div>

        {/* Progress Bar */}
        {isPlaying && (
          <div className="mb-6">
            <div className="w-full bg-neural-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full transition-all duration-2000"
                style={{ width: `${((currentStep + 1) / demoSteps.length) * 100}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {!isPlaying ? (
            <>
              <Button variant="primary" size="lg" glow onClick={startDemo}>
                ▶ Start Demo
              </Button>
              <Button variant="secondary" size="lg" onClick={handleFullDemo}>
                Try Full Demo
              </Button>
            </>
          ) : (
            <div className="text-center">
              <div className="text-primary-400 font-semibold mb-2">
                Demo in Progress...
              </div>
              <Button variant="ghost" size="sm" onClick={() => setIsPlaying(false)}>
                Stop Demo
              </Button>
            </div>
          )}
        </div>

        {/* Success Message */}
        {!isPlaying && currentStep === demoSteps.length - 1 && (
          <div className="mt-6 p-4 bg-cyber-500/20 border border-cyber-500/30 rounded-lg text-center">
            <div className="text-2xl mb-2">🎉</div>
            <h3 className="font-semibold text-cyber-400 mb-2">Demo Complete!</h3>
            <p className="text-sm text-neural-300 mb-4">
              Ready to experience the full power of WarrantyAI?
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="primary" size="sm" onClick={handleFullDemo}>
                Try Full Demo
              </Button>
              <Button variant="cyber" size="sm" onClick={() => window.location.href = '/sign-up'}>
                Get Started Free
              </Button>
            </div>
          </div>
        )}

        {/* Features Highlight */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="p-3 bg-neural-800/30 rounded-lg">
            <div className="text-lg mb-1">99%</div>
            <div className="text-xs text-neural-400">AI Accuracy</div>
          </div>
          <div className="p-3 bg-neural-800/30 rounded-lg">
            <div className="text-lg mb-1">10x</div>
            <div className="text-xs text-neural-400">Faster Setup</div>
          </div>
          <div className="p-3 bg-neural-800/30 rounded-lg">
            <div className="text-lg mb-1">$2,400</div>
            <div className="text-xs text-neural-400">Avg. Savings</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiniDemoLoop;

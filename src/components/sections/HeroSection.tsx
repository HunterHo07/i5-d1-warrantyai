'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { AnimationUtils } from '@/lib/animations';
import MiniDemoLoop from '@/components/effects/MiniDemoLoop';

export const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [showMiniDemo, setShowMiniDemo] = useState(false);

  const fullText = "Never miss a warranty again.";

  useEffect(() => {
    // Typing animation
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setShowCursor(false);
      }
    }, 100);

    // Cursor blinking
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    // GSAP Animations
    const tl = AnimationUtils.createTimeline({ delay: 0.5 });
    
    if (headlineRef.current) {
      tl.fromTo(headlineRef.current, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
      );
    }
    
    if (sublineRef.current) {
      tl.fromTo(sublineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.5'
      );
    }
    
    if (ctaRef.current) {
      tl.fromTo(ctaRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.3'
      );
    }
    
    if (demoRef.current) {
      tl.fromTo(demoRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.7)' },
        '-=0.5'
      );
    }

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
      tl.kill();
    };
  }, []);

  const handleDemoClick = () => {
    setShowMiniDemo(true);
  };

  const handleGetStartedClick = () => {
    window.location.href = '/sign-up';
  };

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-neural-900 via-neural-800 to-primary-900">
        <div className="absolute inset-0 neural-bg opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-neural-900/50 to-transparent"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-primary-500 rounded-full animate-float opacity-60"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-accent-500 rounded-full animate-float opacity-40" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-40 left-20 w-3 h-3 bg-cyber-500 rounded-full animate-float opacity-50" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 right-10 w-5 h-5 bg-primary-400 rounded-full animate-float opacity-30" style={{ animationDelay: '0.5s' }}></div>

      {/* Main Content */}
      <div className="relative z-10 container-custom text-center px-4">
        <div className="max-w-4xl mx-auto">
          {/* Logo/Brand */}
          <div className="mb-8">
            <div className="inline-flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
              </div>
              <span className="text-2xl font-bold text-gradient">WarrantyAI</span>
            </div>
          </div>

          {/* Animated Headline */}
          <h1 
            ref={headlineRef}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="text-gradient">
              {typedText}
              {showCursor && <span className="typing-cursor">|</span>}
            </span>
          </h1>

          {/* Subheadline */}
          <p 
            ref={sublineRef}
            className="text-xl md:text-2xl text-neural-300 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Smart AI-powered platform that tracks, manages, and maximizes your warranties across 
            <span className="text-primary-400"> electronics</span>, 
            <span className="text-accent-400"> home appliances</span>, 
            <span className="text-cyber-400"> vehicles</span>, and more.
          </p>

          {/* CTA Buttons */}
          <div 
            ref={ctaRef}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <Button 
              variant="primary" 
              size="lg" 
              glow
              onClick={handleGetStartedClick}
              className="min-w-[200px]"
            >
              Get Started Free
            </Button>
            <Button 
              variant="secondary" 
              size="lg"
              onClick={handleDemoClick}
              className="min-w-[200px]"
            >
              Watch Demo
            </Button>
          </div>

          {/* Mini Demo Preview */}
          <div 
            ref={demoRef}
            className="max-w-2xl mx-auto"
          >
            <div className="card-3d p-8">
              <h3 className="text-xl font-semibold text-primary-400 mb-4">
                See WarrantyAI in Action
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse"></div>
                  <span className="text-neural-300">Upload Receipt</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <span className="text-neural-300">AI Extraction</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-cyber-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                  <span className="text-neural-300">Smart Tracking</span>
                </div>
              </div>
              
              {/* Simulated Progress Bar */}
              <div className="mt-6">
                <div className="w-full bg-neural-700 rounded-full h-2">
                  <div className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
                </div>
                <p className="text-xs text-neural-400 mt-2">Processing warranty information...</p>
              </div>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-sm text-neural-400">Trusted by 10,000+ users</div>
            <div className="text-sm text-neural-400">•</div>
            <div className="text-sm text-neural-400">99.9% Uptime</div>
            <div className="text-sm text-neural-400">•</div>
            <div className="text-sm text-neural-400">Bank-level Security</div>
          </div>
        </div>
      </div>

      {/* Mini Demo Loop */}
      <MiniDemoLoop
        isVisible={showMiniDemo}
        onClose={() => setShowMiniDemo(false)}
      />

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center space-y-2 animate-bounce">
          <span className="text-xs text-neural-400">Scroll to explore</span>
          <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

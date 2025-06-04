'use client';

import { useEffect, useRef, useState } from 'react';
import { animations } from '@/lib/gsap';
import Button from '@/components/ui/Button';
import ParticleSystem from '@/components/effects/ParticleSystem';

const HeroSection = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const [typedText, setTypedText] = useState('');
  
  const fullText = "Never miss a warranty again.";

  useEffect(() => {
    // Typing animation for tagline
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTypedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, 100);

    // GSAP animations
    const tl = animations.createTimeline();
    
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    )
    .fromTo(ctaRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
      "-=0.3"
    );

    return () => {
      clearInterval(typingInterval);
    };
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-primary"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-tertiary"></div>

        {/* Particle System */}
        <ParticleSystem
          particleCount={80}
          color="#00D4FF"
          size={3}
          speed={0.3}
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Logo */}
        <div className="mb-8">
          <div className="inline-flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-ai-blue to-ai-purple rounded-lg flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <span className="text-2xl font-bold text-gradient">WarrantyAI</span>
          </div>
        </div>

        {/* Main Title */}
        <h1 
          ref={titleRef}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-6 leading-tight"
        >
          Smart Warranty
          <br />
          <span className="text-gradient">Management</span>
          <br />
          with AI
        </h1>

        {/* Subtitle with typing effect */}
        <div 
          ref={subtitleRef}
          className="text-xl md:text-2xl text-text-secondary mb-8 max-w-3xl mx-auto"
        >
          <span className="block mb-2">
            {typedText}
            <span className="animate-pulse">|</span>
          </span>
          <span className="text-lg">
            Track, manage, and maximize all your warranties with AI-powered scanning and smart reminders.
          </span>
        </div>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button
            variant="primary"
            size="lg"
            className="min-w-[200px]"
            onClick={() => window.location.href = '/signup'}
          >
            Get Started Free
          </Button>
          <Button
            variant="secondary"
            size="lg"
            className="min-w-[200px]"
            onClick={() => window.location.href = '/demo'}
          >
            Try Demo
          </Button>
        </div>

        {/* Mini Demo Preview */}
        <div className="relative max-w-4xl mx-auto">
          <div className="glass-card p-8 rounded-2xl">
            <div className="grid md:grid-cols-3 gap-6 items-center">
              {/* Step 1: Upload */}
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-ai-blue to-ai-cyan rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Upload Receipt</h3>
                <p className="text-text-secondary text-sm">Scan or upload any receipt photo</p>
              </div>

              {/* Arrow */}
              <div className="hidden md:flex justify-center">
                <svg className="w-8 h-8 text-ai-blue animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>

              {/* Step 2: AI Processing */}
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-ai-purple to-ai-pink rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-glow animation-delay-200">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">AI Extraction</h3>
                <p className="text-text-secondary text-sm">Smart recognition of product details</p>
              </div>

              {/* Arrow */}
              <div className="hidden md:flex justify-center">
                <svg className="w-8 h-8 text-ai-blue animate-pulse animation-delay-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>

              {/* Step 3: Smart Tracking */}
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-ai-cyan to-ai-blue rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-glow animation-delay-400">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 00-15 0v5h5l-5 5-5-5h5V7a9.5 9.5 0 0119 0v10z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Smart Reminders</h3>
                <p className="text-text-secondary text-sm">Never miss warranty expiration</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-ai-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

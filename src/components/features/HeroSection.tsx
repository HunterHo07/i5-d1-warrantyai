'use client';

import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import { 
  Zap, 
  Shield, 
  Smartphone, 
  Car, 
  Home, 
  ArrowRight,
  Sparkles,
  Eye,
  Scan
} from 'lucide-react';

const HeroSection: React.FC = () => {
  const [typedText, setTypedText] = useState('');
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const floatingCardsRef = useRef<HTMLDivElement>(null);

  const phrases = [
    'Never miss a warranty again',
    'Track all your purchases',
    'Get smart reminders',
    'Manage claims easily',
    'Protect your investments'
  ];

  // Typing animation effect
  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = isDeleting ? 500 : 2000;

    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentPhrase) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
      } else {
        setTypedText(prev => 
          isDeleting 
            ? prev.slice(0, -1)
            : currentPhrase.slice(0, prev.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [typedText, currentPhraseIndex, isDeleting, phrases]);

  // Floating cards animation
  useEffect(() => {
    const cards = floatingCardsRef.current?.children;
    if (!cards) return;

    Array.from(cards).forEach((card, index) => {
      const element = card as HTMLElement;
      const delay = index * 0.5;
      const duration = 3 + Math.random() * 2;
      
      element.style.animationDelay = `${delay}s`;
      element.style.animationDuration = `${duration}s`;
    });
  }, []);

  const warrantyCards = [
    { icon: Smartphone, label: 'iPhone 15 Pro', status: 'Active', color: 'from-blue-500 to-purple-600' },
    { icon: Car, label: 'Tesla Model 3', status: 'Active', color: 'from-green-500 to-blue-600' },
    { icon: Home, label: 'Smart TV', status: 'Expiring', color: 'from-orange-500 to-red-600' },
    { icon: Shield, label: 'MacBook Pro', status: 'Active', color: 'from-purple-500 to-pink-600' },
  ];

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-surface to-background"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Matrix-like background */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-px bg-gradient-to-b from-transparent via-primary to-transparent animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                height: `${Math.random() * 100 + 50}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-secondary/20 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-accent/20 rounded-full blur-xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* AI Eye Tracker */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center animate-glow">
                <Eye className="w-8 h-8 text-white animate-pulse" />
              </div>
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-accent animate-spin" />
            </div>
          </div>

          {/* Animated Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">
              {typedText}
            </span>
            <span className="animate-pulse text-primary">|</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-text-secondary mb-8 leading-relaxed max-w-3xl mx-auto">
            Smart AI-powered warranty management platform. Track, manage, and get reminders for all your warranties, services, and coverage across electronics, home appliances, vehicles, and more.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="primary" size="lg" className="group">
              <Scan className="w-5 h-5 mr-2 group-hover:animate-pulse" />
              Start Protecting Your Purchases
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg">
              <Zap className="w-5 h-5 mr-2" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { value: '10K+', label: 'Warranties Tracked' },
              { value: '$2.3M', label: 'Money Saved' },
              { value: '95%', label: 'Claims Success' },
              { value: '24/7', label: 'AI Assistant' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-text-secondary">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Warranty Cards */}
        <div 
          ref={floatingCardsRef}
          className="absolute inset-0 pointer-events-none"
        >
          {warrantyCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <div
                key={index}
                className={cn(
                  'absolute w-48 h-32 rounded-xl glass border border-border/50',
                  'animate-float opacity-80 hover:opacity-100 transition-opacity',
                  index === 0 && 'top-1/4 left-8',
                  index === 1 && 'top-1/3 right-8',
                  index === 2 && 'bottom-1/3 left-16',
                  index === 3 && 'bottom-1/4 right-16'
                )}
                style={{
                  animationDelay: `${index * 0.5}s`,
                  animationDuration: `${3 + index * 0.5}s`,
                }}
              >
                <div className="p-4 h-full flex flex-col justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={cn(
                      'w-10 h-10 rounded-lg flex items-center justify-center',
                      `bg-gradient-to-br ${card.color}`
                    )}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary">
                        {card.label}
                      </div>
                      <div className={cn(
                        'text-xs font-medium',
                        card.status === 'Active' ? 'text-success' : 'text-warning'
                      )}>
                        {card.status}
                      </div>
                    </div>
                  </div>
                  <div className="w-full h-1 bg-border rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        'h-full rounded-full',
                        card.status === 'Active' ? 'bg-success w-3/4' : 'bg-warning w-1/4'
                      )}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </div>

      {/* Mini Demo Preview */}
      <div className="absolute bottom-20 right-8 w-80 h-48 glass rounded-xl border border-border/50 p-4 hidden lg:block">
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-3 h-3 bg-success rounded-full animate-pulse" />
          <span className="text-sm font-medium text-text-primary">Live Receipt Scanning</span>
        </div>
        <div className="space-y-2">
          <div className="h-2 bg-border rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full animate-pulse w-3/4" />
          </div>
          <div className="text-xs text-text-secondary">
            Extracting warranty information...
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <Shield className="w-3 h-3 text-success" />
            <span className="text-success">iPhone 15 Pro detected</span>
          </div>
          <div className="flex items-center space-x-2 text-xs">
            <Sparkles className="w-3 h-3 text-accent" />
            <span className="text-accent">2-year warranty found</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

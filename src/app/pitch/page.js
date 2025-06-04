'use client';

import { useState, useEffect, useRef } from 'react';
import { animations } from '@/lib/gsap';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function PitchDeckPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slideRef = useRef(null);

  useEffect(() => {
    if (slideRef.current) {
      animations.fadeIn(slideRef.current, { delay: 0.3 });
    }
  }, [currentSlide]);

  const slides = [
    {
      title: "WarrantyAI",
      subtitle: "Never Miss a Warranty Again",
      content: (
        <div className="text-center space-y-8">
          <div className="w-24 h-24 bg-gradient-to-r from-ai-blue to-ai-purple rounded-2xl flex items-center justify-center mx-auto">
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>
          <div>
            <h1 className="text-5xl font-bold text-gradient mb-4">WarrantyAI</h1>
            <p className="text-2xl text-text-secondary">Smart Warranty Management with AI</p>
          </div>
          <div className="text-lg text-text-secondary">
            Transforming how people protect their investments
          </div>
        </div>
      )
    },
    {
      title: "The Problem",
      subtitle: "$2.3B Lost Annually",
      content: (
        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card variant="glass" className="p-6 border-red-500/20">
              <h3 className="text-xl font-bold text-red-400 mb-4">Consumer Pain Points</h3>
              <ul className="space-y-3 text-text-secondary">
                <li>• 73% lose receipts within 6 months</li>
                <li>• 68% forget warranty expiration dates</li>
                <li>• 45% miss valuable warranty claims</li>
                <li>• 82% find warranty management "frustrating"</li>
              </ul>
            </Card>
            <Card variant="glass" className="p-6">
              <h3 className="text-xl font-bold text-text-primary mb-4">Market Impact</h3>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gradient">$2.3B</div>
                  <div className="text-text-secondary">Unclaimed warranties annually</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-gradient">25+</div>
                  <div className="text-text-secondary">Items per household</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )
    },
    {
      title: "Our Solution",
      subtitle: "AI-Powered Warranty Management",
      content: (
        <div className="space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <Card variant="glass" className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-ai-blue to-ai-purple rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">AI Scanning</h3>
              <p className="text-text-secondary text-sm">95%+ accuracy in receipt recognition</p>
            </Card>
            <Card variant="glass" className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-ai-cyan to-ai-blue rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 00-15 0v5h5l-5 5-5-5h5V7a9.5 9.5 0 0119 0v10z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Smart Reminders</h3>
              <p className="text-text-secondary text-sm">Proactive notifications before expiry</p>
            </Card>
            <Card variant="glass" className="p-6 text-center">
              <div className="w-12 h-12 bg-gradient-to-r from-ai-purple to-ai-pink rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">Claim Assistant</h3>
              <p className="text-text-secondary text-sm">85% claim success rate</p>
            </Card>
          </div>
        </div>
      )
    },
    {
      title: "Market Opportunity",
      subtitle: "$68.6B Total Addressable Market",
      content: (
        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card variant="glass" className="p-6">
              <h3 className="text-xl font-bold text-text-primary mb-6">Market Size</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Consumer Electronics</span>
                  <span className="text-ai-blue font-bold">$28.5B</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Home Appliances</span>
                  <span className="text-ai-blue font-bold">$15.3B</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Automotive</span>
                  <span className="text-ai-blue font-bold">$24.8B</span>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-text-primary font-semibold">Total TAM</span>
                    <span className="text-gradient font-bold text-xl">$68.6B</span>
                  </div>
                </div>
              </div>
            </Card>
            <Card variant="glass" className="p-6">
              <h3 className="text-xl font-bold text-text-primary mb-6">Growth Projections</h3>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gradient">9.2%</div>
                  <div className="text-text-secondary">Annual Growth Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gradient">$7.8B</div>
                  <div className="text-text-secondary">Market by 2030</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )
    },
    {
      title: "Business Model",
      subtitle: "Freemium with Enterprise API",
      content: (
        <div className="space-y-8">
          <div className="grid md:grid-cols-3 gap-6">
            <Card variant="glass" className="p-6 text-center">
              <h3 className="text-lg font-bold text-text-primary mb-4">Free Tier</h3>
              <div className="text-3xl font-bold text-gradient mb-2">$0</div>
              <p className="text-text-secondary text-sm">10 items, basic features</p>
              <div className="mt-4 text-text-secondary text-sm">User acquisition</div>
            </Card>
            <Card variant="neon" className="p-6 text-center">
              <h3 className="text-lg font-bold text-text-primary mb-4">Pro</h3>
              <div className="text-3xl font-bold text-gradient mb-2">$9.99</div>
              <p className="text-text-secondary text-sm">Unlimited, AI features</p>
              <div className="mt-4 text-ai-blue text-sm font-semibold">Primary revenue</div>
            </Card>
            <Card variant="glass" className="p-6 text-center">
              <h3 className="text-lg font-bold text-text-primary mb-4">Enterprise</h3>
              <div className="text-3xl font-bold text-gradient mb-2">Custom</div>
              <p className="text-text-secondary text-sm">API, bulk features</p>
              <div className="mt-4 text-text-secondary text-sm">High-value customers</div>
            </Card>
          </div>
          <Card variant="glass" className="p-6">
            <h3 className="text-xl font-bold text-text-primary mb-4">Revenue Projections</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-bold text-ai-blue">Year 1</div>
                <div className="text-text-secondary">$120K ARR</div>
                <div className="text-sm text-text-muted">1K paid users</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-ai-blue">Year 2</div>
                <div className="text-text-secondary">$1.8M ARR</div>
                <div className="text-sm text-text-muted">15K paid users</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-ai-blue">Year 3</div>
                <div className="text-text-secondary">$9M ARR</div>
                <div className="text-sm text-text-muted">75K paid users</div>
              </div>
            </div>
          </Card>
        </div>
      )
    },
    {
      title: "Competitive Advantage",
      subtitle: "First-Mover in AI Warranty Management",
      content: (
        <div className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Card variant="glass" className="p-6">
              <h3 className="text-xl font-bold text-text-primary mb-4">Our Advantages</h3>
              <ul className="space-y-3 text-text-secondary">
                <li className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-ai-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>First AI-powered warranty platform</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-ai-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Comprehensive category coverage</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-ai-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>3D/AR visualization roadmap</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-5 h-5 text-ai-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Claim success optimization</span>
                </li>
              </ul>
            </Card>
            <Card variant="glass" className="p-6">
              <h3 className="text-xl font-bold text-text-primary mb-4">Competition</h3>
              <div className="space-y-4">
                <div>
                  <div className="text-text-primary font-medium">Bilt, Everdence</div>
                  <div className="text-text-secondary text-sm">Receipt storage only, no AI</div>
                </div>
                <div>
                  <div className="text-text-primary font-medium">Manufacturer Apps</div>
                  <div className="text-text-secondary text-sm">Brand-specific, limited scope</div>
                </div>
                <div>
                  <div className="text-text-primary font-medium">Manual Solutions</div>
                  <div className="text-text-secondary text-sm">Spreadsheets, folders</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )
    },
    {
      title: "Traction & Roadmap",
      subtitle: "MVP to Market Leader",
      content: (
        <div className="space-y-8">
          <Card variant="glass" className="p-6">
            <h3 className="text-xl font-bold text-text-primary mb-6">Development Roadmap</h3>
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-ai-blue rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
                <div>
                  <div className="text-text-primary font-medium">MVP Launch (Q1 2024)</div>
                  <div className="text-text-secondary text-sm">Manual upload, AI extraction, basic dashboard</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-ai-purple rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
                <div>
                  <div className="text-text-primary font-medium">Smart Integration (Q2 2024)</div>
                  <div className="text-text-secondary text-sm">Gmail sync, auto-import, enhanced AI</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-ai-cyan rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
                <div>
                  <div className="text-text-primary font-medium">Advanced Features (Q3 2024)</div>
                  <div className="text-text-secondary text-sm">Claim assistant, service reminders</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center text-white text-sm font-bold">4</div>
                <div>
                  <div className="text-text-primary font-medium">AR/3D Platform (Q4 2024)</div>
                  <div className="text-text-secondary text-sm">Visual inventory, ownership verification</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )
    },
    {
      title: "Investment Ask",
      subtitle: "$2M Seed Round",
      content: (
        <div className="space-y-8">
          <div className="text-center">
            <div className="text-6xl font-bold text-gradient mb-4">$2M</div>
            <div className="text-xl text-text-secondary">Seed Funding Round</div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card variant="glass" className="p-6">
              <h3 className="text-xl font-bold text-text-primary mb-4">Use of Funds</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Product Development</span>
                  <span className="text-ai-blue font-bold">40%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Team Expansion</span>
                  <span className="text-ai-blue font-bold">30%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Marketing & Growth</span>
                  <span className="text-ai-blue font-bold">20%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Operations</span>
                  <span className="text-ai-blue font-bold">10%</span>
                </div>
              </div>
            </Card>
            
            <Card variant="glass" className="p-6">
              <h3 className="text-xl font-bold text-text-primary mb-4">18-Month Milestones</h3>
              <ul className="space-y-3 text-text-secondary">
                <li>• 100K+ registered users</li>
                <li>• 15K+ paid subscribers</li>
                <li>• $1.8M ARR</li>
                <li>• Series A readiness</li>
                <li>• Enterprise partnerships</li>
              </ul>
            </Card>
          </div>
          
          <div className="text-center">
            <Button variant="primary" size="lg">
              Schedule Investor Meeting
            </Button>
          </div>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-bg-primary pt-16">
        <div className="max-w-6xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Investor <span className="text-gradient">Pitch Deck</span>
            </h1>
            <div className="flex items-center justify-center space-x-4 text-text-secondary">
              <span>Slide {currentSlide + 1} of {slides.length}</span>
              <div className="flex space-x-1">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentSlide ? 'bg-ai-blue' : 'bg-gray-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Slide Content */}
          <div ref={slideRef} className="min-h-[600px]">
            <Card variant="glass" className="p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-text-primary mb-2">
                  {slides[currentSlide].title}
                </h2>
                <p className="text-xl text-text-secondary">
                  {slides[currentSlide].subtitle}
                </p>
              </div>
              
              {slides[currentSlide].content}
            </Card>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <Button variant="outline" onClick={prevSlide}>
              ← Previous
            </Button>
            <div className="flex space-x-4">
              <Button variant="ghost">
                Download PDF
              </Button>
              <Button variant="secondary">
                Contact Investor Relations
              </Button>
            </div>
            <Button variant="outline" onClick={nextSlide}>
              Next →
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

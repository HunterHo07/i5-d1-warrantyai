'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import TypingEffect from '@/components/effects/TypingEffect';

export default function PitchDeckPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);

  const slides = [
    {
      title: 'WarrantyAI',
      subtitle: 'Never Miss a Warranty Again',
      content: (
        <div className="text-center">
          <div className="text-6xl mb-8">🤖</div>
          <h1 className="text-5xl font-bold text-gradient mb-6">WarrantyAI</h1>
          <p className="text-2xl text-neural-300 mb-8">
            Smart AI-powered warranty management platform
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-3d">
              <div className="text-3xl mb-4">📱</div>
              <div className="text-lg font-semibold text-primary-400">AI-Powered</div>
              <div className="text-sm text-neural-300">99% extraction accuracy</div>
            </div>
            <div className="card-3d">
              <div className="text-3xl mb-4">🏠</div>
              <div className="text-lg font-semibold text-accent-400">Universal</div>
              <div className="text-sm text-neural-300">All product categories</div>
            </div>
            <div className="card-3d">
              <div className="text-3xl mb-4">🚀</div>
              <div className="text-lg font-semibold text-cyber-400">Future-Ready</div>
              <div className="text-sm text-neural-300">3D/AR visualization</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'The Problem',
      subtitle: '$13.39B Market Opportunity',
      content: (
        <div>
          <h2 className="text-4xl font-bold text-gradient mb-8 text-center">The Problem</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="card-3d bg-red-500/10 border-red-500/30">
                <h3 className="text-2xl font-bold text-red-400 mb-4">Consumer Pain Points</h3>
                <ul className="space-y-3 text-neural-300">
                  <li>• 73% lose receipts within 6 months</li>
                  <li>• 68% forget warranty expiration dates</li>
                  <li>• $2,400 average annual loss per household</li>
                  <li>• 25+ warranted items per household</li>
                  <li>• Manual tracking is chaotic and unreliable</li>
                </ul>
              </div>
            </div>
            <div className="space-y-6">
              <div className="card-3d">
                <h3 className="text-2xl font-bold text-primary-400 mb-4">Market Size</h3>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-gradient">$13.39B</div>
                    <div className="text-sm text-neural-400">Global warranty management market</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-accent-400">15.2%</div>
                    <div className="text-sm text-neural-400">CAGR (2024-2029)</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyber-400">$27.1B</div>
                    <div className="text-sm text-neural-400">Projected 2029 market size</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Our Solution',
      subtitle: 'AI-Powered Warranty Management',
      content: (
        <div>
          <h2 className="text-4xl font-bold text-gradient mb-8 text-center">Our Solution</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="card-3d">
                <h3 className="text-xl font-bold text-primary-400 mb-4">🤖 AI-Powered Extraction</h3>
                <p className="text-neural-300">99% accurate receipt scanning and warranty data extraction</p>
              </div>
              <div className="card-3d">
                <h3 className="text-xl font-bold text-accent-400 mb-4">📱 Smart Reminders</h3>
                <p className="text-neural-300">Proactive alerts before warranty expiration</p>
              </div>
              <div className="card-3d">
                <h3 className="text-xl font-bold text-cyber-400 mb-4">🏠 3D/AR Visualization</h3>
                <p className="text-neural-300">Room-by-room digital inventory with AR overlay</p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="card-3d">
                <h3 className="text-xl font-bold text-primary-400 mb-4">🔒 Blockchain Proof</h3>
                <p className="text-neural-300">Tamper-proof ownership verification</p>
              </div>
              <div className="card-3d">
                <h3 className="text-xl font-bold text-accent-400 mb-4">🌐 Universal Coverage</h3>
                <p className="text-neural-300">Electronics, home, vehicles, consumables</p>
              </div>
              <div className="card-3d">
                <h3 className="text-xl font-bold text-cyber-400 mb-4">📊 Predictive Analytics</h3>
                <p className="text-neural-300">Smart replacement timing and optimization</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Business Model',
      subtitle: 'Scalable SaaS Revenue',
      content: (
        <div>
          <h2 className="text-4xl font-bold text-gradient mb-8 text-center">Business Model</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="card-3d text-center">
              <h3 className="text-xl font-bold text-primary-400 mb-4">Freemium</h3>
              <div className="text-3xl font-bold text-white mb-2">$0</div>
              <p className="text-sm text-neural-300">10 items, basic features</p>
            </div>
            <div className="card-3d text-center border-accent-500/50">
              <h3 className="text-xl font-bold text-accent-400 mb-4">Pro</h3>
              <div className="text-3xl font-bold text-white mb-2">$7.99</div>
              <p className="text-sm text-neural-300">Unlimited, AI, 3D/AR</p>
            </div>
            <div className="card-3d text-center">
              <h3 className="text-xl font-bold text-cyber-400 mb-4">Enterprise</h3>
              <div className="text-3xl font-bold text-white mb-2">$39.99</div>
              <p className="text-sm text-neural-300">Teams, API, custom</p>
            </div>
          </div>
          <div className="card-3d">
            <h3 className="text-2xl font-bold text-gradient mb-6 text-center">Revenue Projections</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-400">Year 1</div>
                <div className="text-lg text-white">$500K ARR</div>
                <div className="text-sm text-neural-400">10K users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent-400">Year 2</div>
                <div className="text-lg text-white">$2.5M ARR</div>
                <div className="text-sm text-neural-400">50K users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-cyber-400">Year 3</div>
                <div className="text-lg text-white">$10M ARR</div>
                <div className="text-sm text-neural-400">200K users</div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Market Traction',
      subtitle: 'Strong Early Validation',
      content: (
        <div>
          <h2 className="text-4xl font-bold text-gradient mb-8 text-center">Market Traction</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="card-3d">
                <h3 className="text-xl font-bold text-primary-400 mb-4">User Metrics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-neural-300">Beta Users:</span>
                    <span className="text-white font-bold">1,000+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neural-300">Satisfaction Rate:</span>
                    <span className="text-cyber-400 font-bold">95%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neural-300">Receipts Processed:</span>
                    <span className="text-accent-400 font-bold">10,000+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neural-300">AI Accuracy:</span>
                    <span className="text-primary-400 font-bold">99%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="card-3d">
                <h3 className="text-xl font-bold text-accent-400 mb-4">Key Partnerships</h3>
                <ul className="space-y-3 text-neural-300">
                  <li>• Major retailers for auto-import</li>
                  <li>• 3D model providers for visualization</li>
                  <li>• Cloud infrastructure partners</li>
                  <li>• AI/ML technology providers</li>
                  <li>• Insurance companies for integration</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="card-3d mt-8">
            <h3 className="text-xl font-bold text-cyber-400 mb-4 text-center">Customer Testimonials</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-lg font-semibold text-white mb-2">"Saved me $3,200"</div>
                <div className="text-sm text-neural-400">Sarah Chen, Microsoft</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-white mb-2">"95% claim success"</div>
                <div className="text-sm text-neural-400">Michael Rodriguez, Business Owner</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-white mb-2">"Kids love AR features"</div>
                <div className="text-sm text-neural-400">Emily Johnson, Family</div>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Competitive Advantage',
      subtitle: 'First-Mover in AI + 3D/AR',
      content: (
        <div>
          <h2 className="text-4xl font-bold text-gradient mb-8 text-center">Competitive Advantage</h2>
          <div className="card-3d mb-8">
            <h3 className="text-2xl font-bold text-primary-400 mb-6 text-center">Why We Win</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-cyber-400 rounded-full"></div>
                  <span className="text-white">First AI + 3D/AR combination</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary-400 rounded-full"></div>
                  <span className="text-white">Universal category coverage</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-accent-400 rounded-full"></div>
                  <span className="text-white">Blockchain ownership verification</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-cyber-400 rounded-full"></div>
                  <span className="text-white">Predictive AI capabilities</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary-400 rounded-full"></div>
                  <span className="text-white">Web3/metaverse ready</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-accent-400 rounded-full"></div>
                  <span className="text-white">Strong technical team</span>
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-3d text-center bg-red-500/10 border-red-500/30">
              <h4 className="font-bold text-red-400 mb-2">Traditional</h4>
              <div className="text-2xl font-bold text-white">2/10</div>
              <div className="text-sm text-neural-400">Manual, error-prone</div>
            </div>
            <div className="card-3d text-center bg-yellow-500/10 border-yellow-500/30">
              <h4 className="font-bold text-yellow-400 mb-2">Basic Apps</h4>
              <div className="text-2xl font-bold text-white">5/10</div>
              <div className="text-sm text-neural-400">Limited features</div>
            </div>
            <div className="card-3d text-center bg-cyber-500/10 border-cyber-500/30">
              <h4 className="font-bold text-cyber-400 mb-2">WarrantyAI</h4>
              <div className="text-2xl font-bold text-white">10/10</div>
              <div className="text-sm text-neural-400">Complete solution</div>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Funding Ask',
      subtitle: '$2M Seed Round',
      content: (
        <div>
          <h2 className="text-4xl font-bold text-gradient mb-8 text-center">Funding Ask</h2>
          <div className="card-3d mb-8 text-center">
            <h3 className="text-3xl font-bold text-primary-400 mb-4">$2M Seed Round</h3>
            <p className="text-lg text-neural-300 mb-6">
              18-month runway to reach Series A milestones
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="text-2xl font-bold text-accent-400">40%</div>
                <div className="text-sm text-neural-400">Product Development</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-cyber-400">35%</div>
                <div className="text-sm text-neural-400">Marketing & Growth</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary-400">25%</div>
                <div className="text-sm text-neural-400">Team Expansion</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card-3d">
              <h3 className="text-xl font-bold text-accent-400 mb-4">Use of Funds</h3>
              <ul className="space-y-3 text-neural-300">
                <li>• AI model enhancement and training</li>
                <li>• 3D/AR technology development</li>
                <li>• Mobile app development</li>
                <li>• Marketing and user acquisition</li>
                <li>• Team expansion (5 key hires)</li>
                <li>• Infrastructure and security</li>
              </ul>
            </div>
            <div className="card-3d">
              <h3 className="text-xl font-bold text-cyber-400 mb-4">18-Month Milestones</h3>
              <ul className="space-y-3 text-neural-300">
                <li>• 50,000+ active users</li>
                <li>• $2.5M ARR</li>
                <li>• 3D/AR features launched</li>
                <li>• Enterprise partnerships</li>
                <li>• Series A readiness</li>
                <li>• Market leadership position</li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
  ];

  useEffect(() => {
    if (isAutoPlay) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlay, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleContactInvestors = () => {
    console.log('Contact investors clicked');
    // Simulate investor contact form
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="section-padding border-b border-neural-700/30">
        <div className="container-custom">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gradient mb-2">
                <TypingEffect text="Investor Pitch Deck" speed={80} />
              </h1>
              <p className="text-neural-300">
                WarrantyAI - The Future of Smart Warranty Management
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors duration-300 ${
                  isAutoPlay ? 'bg-primary-500 text-white' : 'bg-neural-700 text-neural-300'
                }`}
              >
                {isAutoPlay ? 'Pause' : 'Auto Play'}
              </button>
              <Button variant="primary" onClick={handleContactInvestors}>
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Navigation */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="flex justify-center space-x-2 mb-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index ? 'bg-primary-500' : 'bg-neural-600'
                }`}
              />
            ))}
          </div>

          {/* Slide Content */}
          <div className="max-w-6xl mx-auto">
            <div className="card-3d min-h-[600px]">
              {slides[currentSlide].content}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-8">
            <Button variant="secondary" onClick={prevSlide} disabled={currentSlide === 0}>
              ← Previous
            </Button>
            <div className="text-center">
              <div className="text-lg font-semibold text-white">
                {slides[currentSlide].title}
              </div>
              <div className="text-sm text-neural-400">
                {slides[currentSlide].subtitle}
              </div>
              <div className="text-xs text-neural-500 mt-2">
                Slide {currentSlide + 1} of {slides.length}
              </div>
            </div>
            <Button variant="secondary" onClick={nextSlide} disabled={currentSlide === slides.length - 1}>
              Next →
            </Button>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="section-padding border-t border-neural-700/30">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gradient mb-4">
              Ready to Invest in the Future?
            </h2>
            <p className="text-neural-300 mb-6">
              Join us in revolutionizing warranty management and building the next unicorn in PropTech.
            </p>
            <Button variant="primary" size="xl" glow onClick={handleContactInvestors}>
              Schedule Investor Meeting
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

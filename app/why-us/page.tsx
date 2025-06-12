'use client';

import React, { useEffect, useRef } from 'react';
import { Button } from '../../components/ui/Button';
import { AnimationUtils } from '../../lib/animations';
import TypingEffect from '../../components/effects/TypingEffect';

export default function WhyUsPage() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  const advantages = [
    {
      title: 'AI-First Approach',
      description: 'Our proprietary AI engine achieves 99% accuracy in receipt extraction, far superior to manual entry or basic OCR solutions.',
      icon: '🤖',
      stats: '99% accuracy',
      color: 'primary',
    },
    {
      title: 'Comprehensive Coverage',
      description: 'First platform to unify electronics, home appliances, vehicles, and consumables in one intelligent system.',
      icon: '🌐',
      stats: '4+ categories',
      color: 'accent',
    },
    {
      title: '3D/AR Visualization',
      description: 'Revolutionary 3D inventory management with AR overlay - see your items in real-world context.',
      icon: '🥽',
      stats: 'Industry first',
      color: 'cyber',
    },
    {
      title: 'Predictive Intelligence',
      description: 'Smart algorithms predict optimal replacement timing and identify potential warranty claims before expiration.',
      icon: '🔮',
      stats: '30 days ahead',
      color: 'primary',
    },
    {
      title: 'Blockchain Security',
      description: 'Ownership verification with blockchain technology ensures your warranty records are tamper-proof and legally valid.',
      icon: '🔒',
      stats: 'Bank-level security',
      color: 'accent',
    },
    {
      title: 'Future-Ready Platform',
      description: 'Built for Web3, metaverse integration, and IoT connectivity - your warranty management evolves with technology.',
      icon: '🚀',
      stats: 'Web3 ready',
      color: 'cyber',
    },
  ];

  const competitors = [
    {
      name: 'Traditional Methods',
      features: {
        'AI Extraction': false,
        '3D Visualization': false,
        'Multi-Category': false,
        'Predictive Alerts': false,
        'Blockchain Proof': false,
        'AR Integration': false,
      },
      rating: 2,
      color: 'red',
    },
    {
      name: 'Basic Receipt Apps',
      features: {
        'AI Extraction': true,
        '3D Visualization': false,
        'Multi-Category': false,
        'Predictive Alerts': false,
        'Blockchain Proof': false,
        'AR Integration': false,
      },
      rating: 3,
      color: 'yellow',
    },
    {
      name: 'WarrantyAI',
      features: {
        'AI Extraction': true,
        '3D Visualization': true,
        'Multi-Category': true,
        'Predictive Alerts': true,
        'Blockchain Proof': true,
        'AR Integration': true,
      },
      rating: 5,
      color: 'green',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Tech Executive',
      company: 'Microsoft',
      quote: 'WarrantyAI saved me $3,200 last year by catching warranty expirations I would have missed. The AI extraction is incredibly accurate.',
      avatar: '👩‍💼',
      rating: 5,
    },
    {
      name: 'Michael Rodriguez',
      role: 'Small Business Owner',
      company: 'Rodriguez Electronics',
      quote: 'Managing warranties for 200+ items was a nightmare. WarrantyAI automated everything and our claim success rate went from 40% to 95%.',
      avatar: '👨‍💻',
      rating: 5,
    },
    {
      name: 'Emily Johnson',
      role: 'Homeowner',
      company: 'Family of 4',
      quote: 'The 3D room visualization is amazing! I can see all my appliances and their warranty status at a glance. My kids love the AR features.',
      avatar: '👩‍🏫',
      rating: 5,
    },
  ];

  const handleGetStarted = () => {
    window.location.href = '/sign-up';
  };

  const handleWatchDemo = () => {
    window.location.href = '/demo';
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <div className="section-padding border-b border-neural-700/30">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-6">
              <TypingEffect text="Why Choose WarrantyAI?" speed={80} />
            </h1>
            <p className="text-xl text-neural-300 mb-8 leading-relaxed">
              We're not just another warranty app. We're the future of intelligent ownership management, 
              combining cutting-edge AI, blockchain security, and immersive visualization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="xl" glow onClick={handleGetStarted}>
                Experience the Difference
              </Button>
              <Button variant="secondary" size="xl" onClick={handleWatchDemo}>
                Watch Live Demo
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Key Advantages */}
      <div ref={sectionRef} className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gradient mb-6">
              Our Competitive Advantages
            </h2>
            <p className="text-xl text-neural-300 max-w-3xl mx-auto">
              Six key differentiators that make WarrantyAI the clear choice for smart warranty management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {advantages.map((advantage, index) => (
              <div key={index} className="card-3d group hover:scale-105 transition-all duration-300">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {advantage.icon}
                </div>
                <h3 className={`text-xl font-semibold mb-4 ${
                  advantage.color === 'primary' ? 'text-primary-400' :
                  advantage.color === 'accent' ? 'text-accent-400' :
                  'text-cyber-400'
                }`}>
                  {advantage.title}
                </h3>
                <p className="text-neural-300 leading-relaxed mb-4">
                  {advantage.description}
                </p>
                <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  advantage.color === 'primary' ? 'bg-primary-500/20 text-primary-400' :
                  advantage.color === 'accent' ? 'bg-accent-500/20 text-accent-400' :
                  'bg-cyber-500/20 text-cyber-400'
                }`}>
                  {advantage.stats}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="section-padding bg-gradient-to-b from-neural-800 to-neural-900">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gradient mb-6">
              How We Compare
            </h2>
            <p className="text-xl text-neural-300 max-w-3xl mx-auto">
              See why WarrantyAI outperforms traditional methods and basic apps across all key features.
            </p>
          </div>

          <div className="card-3d overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neural-600/30">
                  <th className="text-left py-4 px-6 text-neural-300">Features</th>
                  {competitors.map((competitor, index) => (
                    <th key={index} className="text-center py-4 px-6">
                      <div className={`font-semibold ${
                        competitor.color === 'green' ? 'text-cyber-400' :
                        competitor.color === 'yellow' ? 'text-yellow-400' :
                        'text-red-400'
                      }`}>
                        {competitor.name}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.keys(competitors[0].features).map((feature) => (
                  <tr key={feature} className="border-b border-neural-700/20">
                    <td className="py-4 px-6 text-white font-medium">{feature}</td>
                    {competitors.map((competitor, index) => (
                      <td key={index} className="text-center py-4 px-6">
                        {competitor.features[feature as keyof typeof competitor.features] ? (
                          <span className="text-cyber-400 text-xl">✓</span>
                        ) : (
                          <span className="text-red-400 text-xl">✗</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gradient mb-6">
              What Our Users Say
            </h2>
            <p className="text-xl text-neural-300 max-w-3xl mx-auto">
              Real stories from real users who've transformed their warranty management with WarrantyAI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card-3d">
                <div className="flex items-center mb-4">
                  <div className="text-3xl mr-4">{testimonial.avatar}</div>
                  <div>
                    <h4 className="font-semibold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-neural-400">{testimonial.role}</p>
                    <p className="text-sm text-primary-400">{testimonial.company}</p>
                  </div>
                </div>
                <p className="text-neural-300 leading-relaxed mb-4 italic">
                  "{testimonial.quote}"
                </p>
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ROI Calculator */}
      <div className="section-padding bg-gradient-to-b from-neural-900 to-neural-800">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="card-3d text-center">
              <h2 className="text-3xl font-bold text-gradient mb-6">
                Calculate Your ROI
              </h2>
              <p className="text-lg text-neural-300 mb-8">
                See how much WarrantyAI can save you based on your household items.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary-400 mb-2">$2,400</div>
                  <div className="text-sm text-neural-400">Average annual savings</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-accent-400 mb-2">95%</div>
                  <div className="text-sm text-neural-400">Claim success rate</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-cyber-400 mb-2">6 months</div>
                  <div className="text-sm text-neural-400">Payback period</div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary-500/20 to-accent-500/20 border border-primary-500/30 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-white mb-4">
                  WarrantyAI Pro Plan: $7.99/month
                </h3>
                <p className="text-neural-300 mb-4">
                  Pays for itself with just one prevented missed warranty claim.
                </p>
                <div className="text-2xl font-bold text-cyber-400">
                  ROI: 2,500%+ annually
                </div>
              </div>

              <Button variant="primary" size="xl" glow onClick={handleGetStarted}>
                Start Saving Today
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="section-padding border-t border-neural-700/30">
        <div className="container-custom">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gradient mb-6">
              Ready to Join the Future of Warranty Management?
            </h2>
            <p className="text-lg text-neural-300 mb-8 max-w-2xl mx-auto">
              Don't let another warranty expire unnoticed. Join thousands of smart users who never miss a claim.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="xl" glow onClick={handleGetStarted}>
                Get Started Free
              </Button>
              <Button variant="secondary" size="xl" onClick={handleWatchDemo}>
                See Live Demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

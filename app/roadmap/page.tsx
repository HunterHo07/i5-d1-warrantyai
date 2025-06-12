'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '../../components/ui/Button';
import { AnimationUtils } from '../../lib/animations';
import TypingEffect from '../../components/effects/TypingEffect';

export default function RoadmapPage() {
  const [activePhase, setActivePhase] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (timelineRef.current) {
      AnimationUtils.scrollReveal(timelineRef.current, {
        y: 80,
        duration: 1,
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 80%',
        },
      });
    }
  }, []);

  const phases = [
    {
      phase: 'MVP Launch',
      timeline: 'Q1 2024',
      status: 'completed',
      progress: 100,
      title: 'Foundation & Core Features',
      description: 'Launch core warranty management platform with essential features.',
      features: [
        'Manual receipt upload and basic AI extraction',
        'Simple warranty dashboard and reminders',
        'Basic product categorization',
        'Email notifications for expiring warranties',
        'Mobile-responsive web application',
        'User authentication and basic security',
      ],
      achievements: [
        '1,000+ beta users onboarded',
        '95% user satisfaction rate',
        '10,000+ receipts processed',
        'Core AI model trained and deployed',
      ],
      color: 'cyber',
    },
    {
      phase: 'Growth & Enhancement',
      timeline: 'Q2-Q3 2024',
      status: 'in-progress',
      progress: 75,
      title: 'Advanced AI & Automation',
      description: 'Enhanced AI capabilities and automated import features.',
      features: [
        'Advanced AI with 99% extraction accuracy',
        'Gmail and e-commerce auto-import',
        'Smart categorization across all product types',
        'Predictive warranty expiration alerts',
        'Bulk upload and batch processing',
        'API integrations with major retailers',
      ],
      achievements: [
        '10,000+ active users',
        'AI accuracy improved to 99%',
        'Auto-import from 50+ retailers',
        'Mobile app beta launched',
      ],
      color: 'primary',
    },
    {
      phase: 'Visual Innovation',
      timeline: 'Q4 2024',
      status: 'planned',
      progress: 25,
      title: '3D/AR Visualization',
      description: 'Revolutionary 3D inventory management and AR features.',
      features: [
        '3D room-by-room inventory visualization',
        'AR overlay for real-world item identification',
        'Interactive 3D product models',
        'Virtual warranty certificate display',
        'Spatial organization and search',
        'WebXR compatibility for VR headsets',
      ],
      achievements: [
        'Target: 50,000+ users',
        '3D engine integration complete',
        'AR prototype testing',
        'Partnership with 3D model providers',
      ],
      color: 'accent',
    },
    {
      phase: 'Blockchain & Security',
      timeline: 'Q1 2025',
      status: 'planned',
      progress: 0,
      title: 'Ownership Verification',
      description: 'Blockchain-based ownership proof and enhanced security.',
      features: [
        'Blockchain ownership verification',
        'NFT-based warranty certificates',
        'Tamper-proof warranty records',
        'Smart contract integration',
        'Decentralized storage options',
        'Web3 wallet connectivity',
      ],
      achievements: [
        'Target: 100,000+ users',
        'Blockchain infrastructure deployed',
        'Smart contracts audited',
        'Web3 integration complete',
      ],
      color: 'cyber',
    },
    {
      phase: 'Enterprise & Scale',
      timeline: 'Q2-Q3 2025',
      status: 'planned',
      progress: 0,
      title: 'Business Solutions',
      description: 'Enterprise features and business-grade capabilities.',
      features: [
        'Enterprise dashboard and analytics',
        'Team collaboration and sharing',
        'Advanced reporting and insights',
        'White-label solutions',
        'API marketplace and integrations',
        'Custom workflow automation',
      ],
      achievements: [
        'Target: 500,000+ users',
        'Enterprise clients onboarded',
        'B2B partnerships established',
        'Revenue milestone achieved',
      ],
      color: 'primary',
    },
    {
      phase: 'AI Evolution',
      timeline: 'Q4 2025',
      status: 'planned',
      progress: 0,
      title: 'Next-Gen Intelligence',
      description: 'Advanced AI features and predictive capabilities.',
      features: [
        'Predictive replacement recommendations',
        'AI-powered purchase optimization',
        'Intelligent warranty claim assistance',
        'Market trend analysis and insights',
        'Personalized product suggestions',
        'Voice and conversational AI interface',
      ],
      achievements: [
        'Target: 1M+ users',
        'AI model v3.0 deployed',
        'Predictive accuracy >95%',
        'Voice interface launched',
      ],
      color: 'accent',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-cyber-400 bg-cyber-500/20';
      case 'in-progress': return 'text-yellow-400 bg-yellow-500/20';
      case 'planned': return 'text-primary-400 bg-primary-500/20';
      default: return 'text-neural-400 bg-neural-500/20';
    }
  };

  const handleJoinWaitlist = () => {
    window.location.href = '/sign-up';
  };

  const handleRequestFeature = () => {
    console.log('Feature request clicked');
    // Simulate feature request form
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <div className="section-padding border-b border-neural-700/30">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-6">
              <TypingEffect text="Product Roadmap" speed={80} />
            </h1>
            <p className="text-xl text-neural-300 mb-8 leading-relaxed">
              Our journey to revolutionize warranty management. See what we've built, 
              what we're working on, and what's coming next.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="xl" glow onClick={handleJoinWaitlist}>
                Join Early Access
              </Button>
              <Button variant="secondary" size="xl" onClick={handleRequestFeature}>
                Request Feature
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Overview */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gradient mb-6">
              Development Timeline
            </h2>
            <p className="text-xl text-neural-300 max-w-3xl mx-auto">
              From MVP to market leader - our strategic roadmap for the next 18 months.
            </p>
          </div>

          {/* Phase Navigation */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {phases.map((phase, index) => (
              <button
                key={index}
                onClick={() => setActivePhase(index)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activePhase === index
                    ? `bg-gradient-to-r ${
                        phase.color === 'primary' ? 'from-primary-500 to-primary-400' :
                        phase.color === 'accent' ? 'from-accent-500 to-accent-400' :
                        'from-cyber-500 to-cyber-400'
                      } text-white`
                    : 'bg-neural-800/50 text-neural-300 hover:bg-neural-700/50'
                }`}
              >
                {phase.phase}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Timeline */}
      <div ref={timelineRef} className="section-padding bg-gradient-to-b from-neural-800 to-neural-900">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            {phases.map((phase, index) => (
              <div 
                key={index}
                className={`relative mb-16 transition-all duration-500 ${
                  activePhase === index ? 'opacity-100 scale-100' : 'opacity-60 scale-95'
                }`}
              >
                {/* Timeline Line */}
                {index < phases.length - 1 && (
                  <div className="absolute left-8 top-20 w-1 h-32 bg-gradient-to-b from-primary-500 to-accent-500 opacity-30"></div>
                )}

                <div className="flex flex-col lg:flex-row gap-8">
                  {/* Phase Info */}
                  <div className="lg:w-1/3">
                    <div className="card-3d">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold ${
                          phase.color === 'primary' ? 'bg-gradient-to-br from-primary-500 to-primary-400' :
                          phase.color === 'accent' ? 'bg-gradient-to-br from-accent-500 to-accent-400' :
                          'bg-gradient-to-br from-cyber-500 to-cyber-400'
                        } text-white`}>
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{phase.phase}</h3>
                          <p className="text-neural-400">{phase.timeline}</p>
                        </div>
                      </div>

                      <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 ${getStatusColor(phase.status)}`}>
                        {phase.status.replace('-', ' ').toUpperCase()}
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-neural-300">Progress</span>
                          <span className="text-white">{phase.progress}%</span>
                        </div>
                        <div className="w-full bg-neural-700 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full transition-all duration-1000 ${
                              phase.color === 'primary' ? 'bg-gradient-to-r from-primary-500 to-primary-400' :
                              phase.color === 'accent' ? 'bg-gradient-to-r from-accent-500 to-accent-400' :
                              'bg-gradient-to-r from-cyber-500 to-cyber-400'
                            }`}
                            style={{ width: `${phase.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <h4 className={`text-lg font-semibold mb-2 ${
                        phase.color === 'primary' ? 'text-primary-400' :
                        phase.color === 'accent' ? 'text-accent-400' :
                        'text-cyber-400'
                      }`}>
                        {phase.title}
                      </h4>
                      <p className="text-neural-300 text-sm">
                        {phase.description}
                      </p>
                    </div>
                  </div>

                  {/* Features & Achievements */}
                  <div className="lg:w-2/3 space-y-6">
                    {/* Features */}
                    <div className="card-3d">
                      <h4 className="text-lg font-semibold text-white mb-4">Key Features</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {phase.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start space-x-3">
                            <div className={`w-2 h-2 rounded-full mt-2 ${
                              phase.color === 'primary' ? 'bg-primary-500' :
                              phase.color === 'accent' ? 'bg-accent-500' :
                              'bg-cyber-500'
                            }`}></div>
                            <span className="text-neural-300 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="card-3d">
                      <h4 className="text-lg font-semibold text-white mb-4">
                        {phase.status === 'completed' ? 'Achievements' : 'Target Milestones'}
                      </h4>
                      <div className="space-y-3">
                        {phase.achievements.map((achievement, achievementIndex) => (
                          <div key={achievementIndex} className="flex items-center space-x-3">
                            <div className={`text-lg ${
                              phase.status === 'completed' ? 'text-cyber-400' : 'text-yellow-400'
                            }`}>
                              {phase.status === 'completed' ? '✅' : '🎯'}
                            </div>
                            <span className="text-neural-300 text-sm">{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Community Feedback */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="card-3d text-center">
              <h2 className="text-3xl font-bold text-gradient mb-6">
                Shape Our Future
              </h2>
              <p className="text-lg text-neural-300 mb-8">
                Your feedback drives our roadmap. Join our community and help us build 
                the features that matter most to you.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="p-6 bg-primary-500/10 border border-primary-500/30 rounded-lg">
                  <div className="text-3xl mb-4">💡</div>
                  <h3 className="font-semibold text-primary-400 mb-2">Feature Requests</h3>
                  <p className="text-sm text-neural-300">Suggest new features and vote on community ideas</p>
                </div>
                <div className="p-6 bg-accent-500/10 border border-accent-500/30 rounded-lg">
                  <div className="text-3xl mb-4">🐛</div>
                  <h3 className="font-semibold text-accent-400 mb-2">Bug Reports</h3>
                  <p className="text-sm text-neural-300">Help us improve by reporting issues you encounter</p>
                </div>
                <div className="p-6 bg-cyber-500/10 border border-cyber-500/30 rounded-lg">
                  <div className="text-3xl mb-4">🚀</div>
                  <h3 className="font-semibold text-cyber-400 mb-2">Beta Testing</h3>
                  <p className="text-sm text-neural-300">Get early access to new features and provide feedback</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="primary" size="lg" glow onClick={handleJoinWaitlist}>
                  Join Beta Program
                </Button>
                <Button variant="secondary" size="lg" onClick={handleRequestFeature}>
                  Submit Feedback
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Signup */}
      <div className="section-padding border-t border-neural-700/30">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-gradient mb-4">
              Stay Updated on Our Progress
            </h2>
            <p className="text-neural-300 mb-6">
              Get monthly updates on new features, beta releases, and roadmap changes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 max-w-md px-4 py-3 bg-neural-800/50 border border-neural-600/30 rounded-lg text-white placeholder-neural-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <Button variant="primary" size="lg">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

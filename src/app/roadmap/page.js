'use client';

import { useEffect, useRef } from 'react';
import { animations } from '@/lib/gsap';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function RoadmapPage() {
  const pageRef = useRef(null);
  const timelineRef = useRef(null);

  useEffect(() => {
    if (pageRef.current) {
      animations.fadeIn(pageRef.current, { delay: 0.3 });
    }

    // Animate timeline items on scroll
    const timelineItems = timelineRef.current?.querySelectorAll('.timeline-item');
    if (timelineItems) {
      timelineItems.forEach((item, index) => {
        animations.scrollReveal(item, {
          start: "top 80%",
          delay: index * 0.2
        });
      });
    }
  }, []);

  const roadmapPhases = [
    {
      phase: "Phase 1",
      title: "MVP Foundation",
      period: "Q1 2024 - COMPLETED",
      status: "completed",
      description: "Core warranty management with AI-powered receipt scanning",
      features: [
        "Manual receipt upload and processing",
        "AI-powered text extraction (95% accuracy)",
        "Basic warranty dashboard",
        "Email reminder notifications",
        "Mobile-responsive web app",
        "User authentication and profiles"
      ],
      metrics: {
        "Users": "1,000+",
        "Accuracy": "95%",
        "Satisfaction": "4.8/5"
      }
    },
    {
      phase: "Phase 2",
      title: "Smart Integration",
      period: "Q2 2024 - IN PROGRESS",
      status: "current",
      description: "Automated data import and enhanced AI capabilities",
      features: [
        "Gmail/email auto-import integration",
        "Enhanced AI product recognition",
        "Smart categorization and tagging",
        "Advanced notification preferences",
        "Bulk upload and processing",
        "Basic analytics dashboard"
      ],
      metrics: {
        "Target Users": "10,000+",
        "Auto-Import": "80%",
        "Processing Speed": "3x faster"
      }
    },
    {
      phase: "Phase 3",
      title: "Claim Intelligence",
      period: "Q3 2024 - PLANNED",
      status: "planned",
      description: "AI-powered claim assistance and service optimization",
      features: [
        "Intelligent claim assistant",
        "Automated document preparation",
        "Service schedule optimization",
        "Warranty value tracking",
        "Claim success analytics",
        "Integration with service providers"
      ],
      metrics: {
        "Target Users": "50,000+",
        "Claim Success": "85%+",
        "Time Saved": "75%"
      }
    },
    {
      phase: "Phase 4",
      title: "Visual Inventory",
      period: "Q4 2024 - PLANNED",
      status: "planned",
      description: "3D/AR visualization and spatial inventory management",
      features: [
        "3D room scanning and modeling",
        "AR item placement and tracking",
        "Visual warranty status overlay",
        "Spatial search and navigation",
        "Virtual home inventory tours",
        "IoT device integration"
      ],
      metrics: {
        "Target Users": "100,000+",
        "AR Adoption": "60%+",
        "Engagement": "3x increase"
      }
    },
    {
      phase: "Phase 5",
      title: "Enterprise & API",
      period: "Q1 2025 - FUTURE",
      status: "future",
      description: "Business solutions and developer ecosystem",
      features: [
        "Enterprise dashboard and controls",
        "Public API and developer tools",
        "Bulk management features",
        "Team collaboration tools",
        "Advanced reporting and analytics",
        "White-label solutions"
      ],
      metrics: {
        "Enterprise Clients": "500+",
        "API Calls": "1M+/month",
        "Revenue": "$5M+ ARR"
      }
    },
    {
      phase: "Phase 6",
      title: "Web3 & Future",
      period: "Q2 2025 - VISION",
      status: "future",
      description: "Blockchain ownership and metaverse integration",
      features: [
        "Blockchain ownership verification",
        "NFT warranty certificates",
        "Metaverse inventory display",
        "Decentralized warranty marketplace",
        "Smart contract automation",
        "Cross-platform asset tracking"
      ],
      metrics: {
        "Web3 Users": "50,000+",
        "NFT Certificates": "1M+",
        "Marketplace Volume": "$10M+"
      }
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'current': return 'bg-ai-blue';
      case 'planned': return 'bg-ai-purple';
      case 'future': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'Completed';
      case 'current': return 'In Progress';
      case 'planned': return 'Planned';
      case 'future': return 'Future';
      default: return 'Unknown';
    }
  };

  return (
    <>
      <Navigation />
      <main ref={pageRef} className="min-h-screen bg-bg-primary pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-tertiary">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-6">
              Product <span className="text-gradient">Roadmap</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8">
              Our journey from MVP to the future of warranty management. 
              See what's coming next and how we're building the platform of tomorrow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                Join Beta Program
              </Button>
              <Button variant="secondary" size="lg">
                Request Feature
              </Button>
            </div>
          </div>
        </section>

        {/* Current Status */}
        <section className="py-16 bg-bg-secondary">
          <div className="max-w-4xl mx-auto px-6">
            <Card variant="neon" className="p-8 text-center">
              <h2 className="text-2xl font-bold text-text-primary mb-4">
                🚀 Current Status: Phase 2 Development
              </h2>
              <p className="text-text-secondary mb-6">
                We're actively working on smart integration features including Gmail auto-import 
                and enhanced AI capabilities. Join our beta program to get early access!
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl font-bold text-ai-blue">95%</div>
                  <div className="text-text-secondary">AI Accuracy</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-ai-blue">1,000+</div>
                  <div className="text-text-secondary">Beta Users</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-ai-blue">4.8/5</div>
                  <div className="text-text-secondary">User Rating</div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20 bg-bg-primary">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                Development <span className="text-gradient">Timeline</span>
              </h2>
              <p className="text-xl text-text-secondary">
                From MVP to market leader - our strategic development phases
              </p>
            </div>

            <div ref={timelineRef} className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 via-ai-blue via-ai-purple to-gray-500"></div>

              {/* Timeline Items */}
              <div className="space-y-12">
                {roadmapPhases.map((phase, index) => (
                  <div key={index} className="timeline-item relative flex items-start">
                    {/* Timeline Dot */}
                    <div className={`absolute left-6 w-4 h-4 rounded-full ${getStatusColor(phase.status)} border-4 border-bg-primary z-10`}></div>
                    
                    {/* Content */}
                    <div className="ml-20 flex-1">
                      <Card variant="glass" className="p-6 hover:scale-[1.02] transition-transform duration-300">
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                          <div>
                            <div className="flex items-center space-x-3 mb-2">
                              <span className="text-sm font-semibold text-ai-blue">{phase.phase}</span>
                              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                phase.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                                phase.status === 'current' ? 'bg-ai-blue/20 text-ai-blue' :
                                phase.status === 'planned' ? 'bg-ai-purple/20 text-ai-purple' :
                                'bg-gray-500/20 text-gray-400'
                              }`}>
                                {getStatusText(phase.status)}
                              </span>
                            </div>
                            <h3 className="text-2xl font-bold text-text-primary mb-2">{phase.title}</h3>
                            <p className="text-text-secondary mb-4">{phase.description}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-text-muted">{phase.period}</div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          {/* Features */}
                          <div>
                            <h4 className="text-lg font-semibold text-text-primary mb-3">Key Features</h4>
                            <ul className="space-y-2">
                              {phase.features.map((feature, featureIndex) => (
                                <li key={featureIndex} className="flex items-start space-x-2">
                                  <svg className="w-4 h-4 text-ai-blue mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                  </svg>
                                  <span className="text-text-secondary text-sm">{feature}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Metrics */}
                          <div>
                            <h4 className="text-lg font-semibold text-text-primary mb-3">Success Metrics</h4>
                            <div className="space-y-3">
                              {Object.entries(phase.metrics).map(([metric, value], metricIndex) => (
                                <div key={metricIndex} className="flex justify-between items-center">
                                  <span className="text-text-secondary text-sm">{metric}</span>
                                  <span className="text-ai-blue font-semibold">{value}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Community Feedback */}
        <section className="py-20 bg-bg-secondary">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
              Help Shape Our <span className="text-gradient">Future</span>
            </h2>
            <p className="text-xl text-text-secondary mb-8">
              Your feedback drives our roadmap. Join our community and influence the features we build next.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <Card variant="glass" className="p-6 text-center">
                <div className="text-3xl mb-3">💡</div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Feature Requests</h3>
                <p className="text-text-secondary text-sm">Suggest new features and vote on community ideas</p>
              </Card>
              <Card variant="glass" className="p-6 text-center">
                <div className="text-3xl mb-3">🧪</div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Beta Testing</h3>
                <p className="text-text-secondary text-sm">Get early access to new features and provide feedback</p>
              </Card>
              <Card variant="glass" className="p-6 text-center">
                <div className="text-3xl mb-3">🗣️</div>
                <h3 className="text-lg font-semibold text-text-primary mb-2">Community Forum</h3>
                <p className="text-text-secondary text-sm">Connect with other users and share experiences</p>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                Join Community
              </Button>
              <Button variant="secondary" size="lg">
                Submit Feedback
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

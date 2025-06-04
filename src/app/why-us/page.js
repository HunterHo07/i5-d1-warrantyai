'use client';

import { useEffect, useRef } from 'react';
import { animations } from '@/lib/gsap';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function WhyUsPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    if (pageRef.current) {
      animations.fadeIn(pageRef.current, { delay: 0.3 });
    }
  }, []);

  const competitors = [
    {
      name: "WarrantyAI",
      logo: "🤖",
      features: {
        "AI Receipt Scanning": true,
        "Smart Reminders": true,
        "Claim Assistant": true,
        "Multi-Category Support": true,
        "3D/AR Visualization": true,
        "Real-time Sync": true,
        "Privacy-First": true,
        "API Access": true,
        "Mobile App": true,
        "Free Tier": true
      },
      price: "$9.99/mo",
      rating: 5,
      highlight: true
    },
    {
      name: "Bilt",
      logo: "📄",
      features: {
        "AI Receipt Scanning": false,
        "Smart Reminders": false,
        "Claim Assistant": false,
        "Multi-Category Support": false,
        "3D/AR Visualization": false,
        "Real-time Sync": true,
        "Privacy-First": true,
        "API Access": false,
        "Mobile App": true,
        "Free Tier": true
      },
      price: "Free",
      rating: 3
    },
    {
      name: "Everdence",
      logo: "📁",
      features: {
        "AI Receipt Scanning": false,
        "Smart Reminders": true,
        "Claim Assistant": false,
        "Multi-Category Support": true,
        "3D/AR Visualization": false,
        "Real-time Sync": true,
        "Privacy-First": true,
        "API Access": false,
        "Mobile App": false,
        "Free Tier": false
      },
      price: "$4.99/mo",
      rating: 3
    },
    {
      name: "Manual Methods",
      logo: "📊",
      features: {
        "AI Receipt Scanning": false,
        "Smart Reminders": false,
        "Claim Assistant": false,
        "Multi-Category Support": true,
        "3D/AR Visualization": false,
        "Real-time Sync": false,
        "Privacy-First": true,
        "API Access": false,
        "Mobile App": false,
        "Free Tier": true
      },
      price: "Free",
      rating: 2
    }
  ];

  const advantages = [
    {
      icon: "🧠",
      title: "AI-First Approach",
      description: "Our proprietary AI models achieve 95%+ accuracy in receipt recognition and product identification, far exceeding manual entry methods.",
      stats: "95%+ accuracy"
    },
    {
      icon: "🔮",
      title: "Future-Ready Technology",
      description: "Built with AR/3D visualization roadmap, blockchain ownership verification, and Web3 integration for the metaverse future.",
      stats: "Next-gen ready"
    },
    {
      icon: "🎯",
      title: "Comprehensive Coverage",
      description: "Beyond electronics - we cover home appliances, vehicles, food freshness, service schedules, and even subscription renewals.",
      stats: "All categories"
    },
    {
      icon: "🚀",
      title: "Claim Success Rate",
      description: "Our guided claim assistant and document preparation tools achieve 85% successful claim completion vs 45% industry average.",
      stats: "85% success rate"
    },
    {
      icon: "🔒",
      title: "Privacy by Design",
      description: "Bank-level encryption, local storage options, and zero data selling. Your warranty information stays private and secure.",
      stats: "Bank-level security"
    },
    {
      icon: "⚡",
      title: "Real-Time Intelligence",
      description: "Proactive monitoring of warranty status, automatic service reminders, and predictive maintenance suggestions.",
      stats: "Instant updates"
    }
  ];

  const testimonials = [
    {
      quote: "WarrantyAI saved me $800 on my laptop repair. I had completely forgotten about the extended warranty until their reminder came through.",
      author: "Sarah Chen",
      role: "Software Engineer",
      avatar: "👩‍💻",
      rating: 5
    },
    {
      quote: "Finally, a solution that actually works. The AI scanning is incredibly accurate and the claim assistant walked me through everything.",
      author: "Michael Rodriguez",
      role: "Small Business Owner",
      avatar: "👨‍💼",
      rating: 5
    },
    {
      quote: "I manage properties with hundreds of appliances. WarrantyAI's bulk features and API integration are game-changers for our business.",
      author: "Jennifer Park",
      role: "Property Manager",
      avatar: "👩‍🏢",
      rating: 5
    }
  ];

  return (
    <>
      <Navigation />
      <main ref={pageRef} className="min-h-screen bg-bg-primary pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-tertiary">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-text-primary mb-6">
              Why Choose <span className="text-gradient">WarrantyAI</span>?
            </h1>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8">
              We're not just another receipt app. We're the first AI-powered warranty management platform 
              designed for the future of ownership.
            </p>
            <Button variant="primary" size="lg">
              See the Difference
            </Button>
          </div>
        </section>

        {/* Competitive Comparison */}
        <section className="py-20 bg-bg-secondary">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                How We <span className="text-gradient">Compare</span>
              </h2>
              <p className="text-xl text-text-secondary">
                See why WarrantyAI leads the market in features and value
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-4 px-4 text-text-primary font-semibold">Features</th>
                    {competitors.map((competitor, index) => (
                      <th key={index} className={`text-center py-4 px-4 ${competitor.highlight ? 'bg-ai-blue/10 rounded-t-lg' : ''}`}>
                        <div className="space-y-2">
                          <div className="text-2xl">{competitor.logo}</div>
                          <div className={`font-semibold ${competitor.highlight ? 'text-ai-blue' : 'text-text-primary'}`}>
                            {competitor.name}
                          </div>
                          <div className="text-sm text-text-secondary">{competitor.price}</div>
                          <div className="flex justify-center">
                            {[...Array(5)].map((_, i) => (
                              <svg
                                key={i}
                                className={`w-4 h-4 ${i < competitor.rating ? 'text-yellow-400' : 'text-gray-600'}`}
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(competitors[0].features).map((feature, featureIndex) => (
                    <tr key={featureIndex} className="border-b border-white/5">
                      <td className="py-3 px-4 text-text-secondary">{feature}</td>
                      {competitors.map((competitor, compIndex) => (
                        <td key={compIndex} className={`text-center py-3 px-4 ${competitor.highlight ? 'bg-ai-blue/5' : ''}`}>
                          {competitor.features[feature] ? (
                            <svg className="w-5 h-5 text-green-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-5 text-red-400 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Key Advantages */}
        <section className="py-20 bg-bg-primary">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                Our <span className="text-gradient">Advantages</span>
              </h2>
              <p className="text-xl text-text-secondary">
                What makes WarrantyAI the clear choice for smart warranty management
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {advantages.map((advantage, index) => (
                <Card key={index} variant="glass" className="p-6 hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl mb-4">{advantage.icon}</div>
                  <h3 className="text-xl font-bold text-text-primary mb-3">{advantage.title}</h3>
                  <p className="text-text-secondary mb-4">{advantage.description}</p>
                  <div className="text-ai-blue font-semibold">{advantage.stats}</div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Customer Testimonials */}
        <section className="py-20 bg-bg-secondary">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                What Our <span className="text-gradient">Users Say</span>
              </h2>
              <p className="text-xl text-text-secondary">
                Real stories from people who never miss warranties anymore
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} variant="glass" className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-600'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="text-text-primary italic mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center">
                    <div className="text-2xl mr-3">{testimonial.avatar}</div>
                    <div>
                      <div className="font-semibold text-text-primary">{testimonial.author}</div>
                      <div className="text-sm text-text-secondary">{testimonial.role}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-ai-blue/10 to-ai-purple/10">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
              Ready to Experience the <span className="text-gradient">Difference</span>?
            </h2>
            <p className="text-xl text-text-secondary mb-8">
              Join thousands of users who chose the smarter way to manage warranties
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                Start Free Trial
              </Button>
              <Button variant="secondary" size="lg">
                Schedule Demo
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { animations } from '@/lib/gsap';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    if (pageRef.current) {
      animations.fadeIn(pageRef.current, { delay: 0.3 });
    }
  }, []);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  const benefits = [
    {
      icon: "💰",
      title: "Save Money",
      description: "Never miss warranty claims again. Our users save an average of $400 per year on repairs and replacements."
    },
    {
      icon: "⏰",
      title: "Save Time",
      description: "Automated scanning and smart reminders eliminate manual tracking. Spend 75% less time managing warranties."
    },
    {
      icon: "🧠",
      title: "Peace of Mind",
      description: "Know exactly what's covered and when. Sleep better knowing your investments are protected."
    }
  ];

  const socialProof = [
    { metric: "10,000+", label: "Happy Users" },
    { metric: "95%", label: "AI Accuracy" },
    { metric: "$2M+", label: "Claims Saved" },
    { metric: "4.9/5", label: "User Rating" }
  ];

  const testimonials = [
    {
      quote: "WarrantyAI saved me $800 on my laptop repair. I had completely forgotten about the warranty!",
      author: "Sarah M.",
      role: "Software Engineer"
    },
    {
      quote: "The AI scanning is incredibly accurate. It found warranties I didn't even know I had.",
      author: "Mike R.",
      role: "Small Business Owner"
    },
    {
      quote: "Finally, a solution that actually works. No more lost receipts or missed deadlines.",
      author: "Jennifer L.",
      role: "Property Manager"
    }
  ];

  return (
    <>
      <Navigation />
      <main ref={pageRef} className="min-h-screen bg-bg-primary pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-tertiary relative overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-64 h-64 bg-ai-blue/10 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-20 right-20 w-80 h-80 bg-ai-purple/10 rounded-full blur-3xl animate-float animation-delay-200"></div>
          </div>

          <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
            <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 leading-tight">
              Never Miss a
              <br />
              <span className="text-gradient">Warranty Again</span>
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto mb-8">
              AI-powered warranty management that saves you money, time, and stress. 
              Join thousands who protect their investments smarter.
            </p>

            {/* Email Capture Form */}
            <div className="max-w-md mx-auto mb-12">
              {!isSubmitted ? (
                <form onSubmit={handleEmailSubmit} className="flex space-x-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-ai-blue focus:border-transparent backdrop-blur-sm"
                    required
                  />
                  <Button type="submit" variant="primary">
                    Get Started Free
                  </Button>
                </form>
              ) : (
                <Card variant="glass" className="p-4">
                  <div className="flex items-center justify-center space-x-2 text-green-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Thanks! Check your email for early access.</span>
                  </div>
                </Card>
              )}
              <p className="text-sm text-text-muted mt-2">
                Free forever. No credit card required.
              </p>
            </div>

            {/* Social Proof */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {socialProof.map((item, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gradient">{item.metric}</div>
                  <div className="text-text-secondary">{item.label}</div>
                </div>
              ))}
            </div>

            {/* Demo Preview */}
            <Card variant="glass" className="p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-text-primary mb-6">See It In Action</h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-ai-blue to-ai-cyan rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-text-primary mb-2">1. Upload Receipt</h4>
                  <p className="text-text-secondary text-sm">Take a photo or upload any receipt</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-ai-purple to-ai-pink rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-text-primary mb-2">2. AI Extracts Data</h4>
                  <p className="text-text-secondary text-sm">95% accurate product and warranty recognition</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-ai-cyan to-ai-blue rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-5a7.5 7.5 0 00-15 0v5h5l-5 5-5-5h5V7a9.5 9.5 0 0119 0v10z" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-semibold text-text-primary mb-2">3. Get Reminders</h4>
                  <p className="text-text-secondary text-sm">Never miss warranty expiration again</p>
                </div>
              </div>
              <div className="mt-8">
                <Button variant="secondary" size="lg">
                  Watch 2-Minute Demo
                </Button>
              </div>
            </Card>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-bg-secondary">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                Why People Love <span className="text-gradient">WarrantyAI</span>
              </h2>
              <p className="text-xl text-text-secondary">
                Real benefits that make a difference in your daily life
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {benefits.map((benefit, index) => (
                <Card key={index} variant="glass" className="p-6 text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-bold text-text-primary mb-3">{benefit.title}</h3>
                  <p className="text-text-secondary">{benefit.description}</p>
                </Card>
              ))}
            </div>

            {/* Testimonials */}
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} variant="glass" className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-yellow-400"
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
                  <div>
                    <div className="font-semibold text-text-primary">{testimonial.author}</div>
                    <div className="text-sm text-text-secondary">{testimonial.role}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 bg-gradient-to-r from-ai-blue/10 to-ai-purple/10">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-6">
              Ready to Protect Your <span className="text-gradient">Investments</span>?
            </h2>
            <p className="text-xl text-text-secondary mb-8">
              Join thousands of smart consumers who never miss a warranty again
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button variant="primary" size="lg">
                Start Free Trial
              </Button>
              <Button variant="secondary" size="lg">
                Schedule Demo
              </Button>
            </div>
            <div className="flex items-center justify-center space-x-6 text-text-secondary text-sm">
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Free forever plan</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

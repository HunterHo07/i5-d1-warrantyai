'use client';

import { useEffect, useRef } from 'react';
import { animations } from '@/lib/gsap';
import Card from '@/components/ui/Card';

const ProblemSolutionSection = () => {
  const sectionRef = useRef(null);
  const problemRef = useRef(null);
  const solutionRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    // Scroll-triggered animations
    animations.scrollReveal([problemRef.current, solutionRef.current], {
      trigger: sectionRef.current,
      start: "top 70%",
      stagger: 0.3
    });

    // Stats counter animation
    const statElements = statsRef.current?.querySelectorAll('[data-count]');
    if (statElements) {
      statElements.forEach((element) => {
        const finalValue = parseInt(element.dataset.count);
        animations.scrollReveal(element, {
          trigger: statsRef.current,
          start: "top 80%",
          onComplete: () => {
            let currentValue = 0;
            const increment = finalValue / 50;
            const timer = setInterval(() => {
              currentValue += increment;
              if (currentValue >= finalValue) {
                element.textContent = finalValue + (element.dataset.suffix || '');
                clearInterval(timer);
              } else {
                element.textContent = Math.floor(currentValue) + (element.dataset.suffix || '');
              }
            }, 30);
          }
        });
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-bg-secondary relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Morphing shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-ai-blue/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-ai-purple/10 rounded-full blur-xl animate-float animation-delay-200"></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full" style={{
            backgroundImage: `
              linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px'
          }}></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
            The <span className="text-gradient">Problem</span> & Our <span className="text-gradient">Solution</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Millions of people lose money every year due to poor warranty management. We're here to change that.
          </p>
        </div>

        {/* Problem vs Solution Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {/* Problem Side */}
          <div ref={problemRef}>
            <Card variant="glass" className="p-8 h-full border-red-500/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-red-400">The Problem</h3>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-text-primary mb-2">Lost Receipts</h4>
                    <p className="text-text-secondary">73% of consumers lose receipts within 6 months of purchase</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-text-primary mb-2">Forgotten Warranties</h4>
                    <p className="text-text-secondary">68% forget warranty expiration dates and miss claims</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-text-primary mb-2">Manual Chaos</h4>
                    <p className="text-text-secondary">No unified system for tracking 25+ household items with warranties</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-red-400 rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-text-primary mb-2">Lost Money</h4>
                    <p className="text-text-secondary">$2.3B in unclaimed warranties annually in the US alone</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Solution Side */}
          <div ref={solutionRef}>
            <Card variant="glass" className="p-8 h-full border-ai-blue/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-ai-blue to-ai-purple rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gradient">Our Solution</h3>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-ai-blue rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-text-primary mb-2">AI-Powered Scanning</h4>
                    <p className="text-text-secondary">Instant receipt recognition and product data extraction</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-ai-blue rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-text-primary mb-2">Smart Reminders</h4>
                    <p className="text-text-secondary">Proactive alerts before warranty expiration and service dates</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-ai-blue rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-text-primary mb-2">Unified Dashboard</h4>
                    <p className="text-text-secondary">All warranties, services, and coverage in one place</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-2 h-2 bg-ai-blue rounded-full mt-3 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-semibold text-text-primary mb-2">Claim Assistance</h4>
                    <p className="text-text-secondary">Step-by-step guidance to maximize successful claims</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Statistics */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-gradient mb-2" data-count="73" data-suffix="%">0%</div>
            <p className="text-text-secondary">Lose Receipts</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-gradient mb-2" data-count="25" data-suffix="+">0+</div>
            <p className="text-text-secondary">Items per Household</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-gradient mb-2" data-count="2.3" data-suffix="B">0B</div>
            <p className="text-text-secondary">Lost Annually</p>
          </div>
          
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-gradient mb-2" data-count="85" data-suffix="%">0%</div>
            <p className="text-text-secondary">Success Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;

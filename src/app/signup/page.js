'use client';

import { useState, useEffect, useRef } from 'react';
import { animations } from '@/lib/gsap';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function SignUpPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    plan: 'free',
    interests: [],
    notifications: {
      email: true,
      sms: false,
      push: true
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const pageRef = useRef(null);

  useEffect(() => {
    if (pageRef.current) {
      animations.fadeIn(pageRef.current, { delay: 0.3 });
    }
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    setCurrentStep(5); // Success step
  };

  const steps = [
    {
      title: "Create Account",
      description: "Start your warranty management journey",
      component: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-text-primary font-medium mb-2">First Name</label>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-ai-blue focus:border-transparent"
                placeholder="Enter your first name"
              />
            </div>
            <div>
              <label className="block text-text-primary font-medium mb-2">Last Name</label>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-ai-blue focus:border-transparent"
                placeholder="Enter your last name"
              />
            </div>
          </div>
          <div>
            <label className="block text-text-primary font-medium mb-2">Email Address</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-ai-blue focus:border-transparent"
              placeholder="Enter your email address"
            />
          </div>
          <div>
            <label className="block text-text-primary font-medium mb-2">Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-ai-blue focus:border-transparent"
              placeholder="Create a secure password"
            />
          </div>
          <div>
            <label className="block text-text-primary font-medium mb-2">Confirm Password</label>
            <input
              type="password"
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-text-primary placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-ai-blue focus:border-transparent"
              placeholder="Confirm your password"
            />
          </div>
        </div>
      )
    },
    {
      title: "Choose Your Plan",
      description: "Select the plan that fits your needs",
      component: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { id: 'free', name: 'Free', price: '$0', features: ['10 items', 'Basic reminders', 'Mobile app'] },
              { id: 'pro', name: 'Pro', price: '$9.99', features: ['Unlimited items', 'AI scanning', 'Smart reminders'], popular: true },
              { id: 'family', name: 'Family', price: '$14.99', features: ['5 family members', 'Shared inventory', 'Priority support'] }
            ].map((plan) => (
              <Card
                key={plan.id}
                variant={plan.popular ? "neon" : "glass"}
                className={`p-6 cursor-pointer transition-all duration-300 ${
                  formData.plan === plan.id ? 'ring-2 ring-ai-blue' : ''
                }`}
                onClick={() => handleInputChange('plan', plan.id)}
              >
                {plan.popular && (
                  <div className="text-center mb-4">
                    <span className="bg-ai-blue text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <h3 className="text-xl font-bold text-text-primary mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-gradient mb-4">{plan.price}</div>
                  <ul className="space-y-2 text-text-secondary text-sm">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center justify-center space-x-2">
                        <svg className="w-4 h-4 text-ai-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "Your Interests",
      description: "Help us personalize your experience",
      component: (
        <div className="space-y-6">
          <p className="text-text-secondary text-center">
            What types of items do you want to track? (Select all that apply)
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { id: 'electronics', name: 'Electronics', icon: '📱' },
              { id: 'appliances', name: 'Home Appliances', icon: '🏠' },
              { id: 'automotive', name: 'Automotive', icon: '🚗' },
              { id: 'furniture', name: 'Furniture', icon: '🪑' },
              { id: 'tools', name: 'Tools & Equipment', icon: '🔧' },
              { id: 'jewelry', name: 'Jewelry & Watches', icon: '💎' }
            ].map((interest) => (
              <Card
                key={interest.id}
                variant="glass"
                className={`p-4 cursor-pointer text-center transition-all duration-300 ${
                  formData.interests.includes(interest.id) ? 'ring-2 ring-ai-blue bg-ai-blue/10' : ''
                }`}
                onClick={() => handleInterestToggle(interest.id)}
              >
                <div className="text-3xl mb-2">{interest.icon}</div>
                <div className="text-text-primary font-medium">{interest.name}</div>
              </Card>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "Notification Preferences",
      description: "Choose how you want to be notified",
      component: (
        <div className="space-y-6">
          <div className="space-y-4">
            {[
              { id: 'email', name: 'Email Notifications', description: 'Warranty expiration alerts and updates' },
              { id: 'sms', name: 'SMS Notifications', description: 'Urgent reminders via text message' },
              { id: 'push', name: 'Push Notifications', description: 'Real-time alerts on your device' }
            ].map((notification) => (
              <Card key={notification.id} variant="glass" className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-text-primary font-medium">{notification.name}</h3>
                    <p className="text-text-secondary text-sm">{notification.description}</p>
                  </div>
                  <button
                    onClick={() => handleInputChange('notifications', {
                      ...formData.notifications,
                      [notification.id]: !formData.notifications[notification.id]
                    })}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      formData.notifications[notification.id] ? 'bg-ai-blue' : 'bg-gray-600'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        formData.notifications[notification.id] ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )
    },
    {
      title: "Welcome to WarrantyAI!",
      description: "Your account has been created successfully",
      component: (
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-gradient-to-r from-ai-blue to-ai-purple rounded-full flex items-center justify-center mx-auto">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-text-primary">Account Created Successfully!</h3>
          <p className="text-text-secondary">
            Welcome to WarrantyAI, {formData.firstName}! You're all set to start managing your warranties smarter.
          </p>
          <div className="space-y-4">
            <Card variant="glass" className="p-4">
              <h4 className="text-text-primary font-medium mb-2">Next Steps:</h4>
              <ul className="text-text-secondary text-sm space-y-1">
                <li>• Check your email for verification link</li>
                <li>• Download our mobile app</li>
                <li>• Upload your first receipt</li>
                <li>• Explore the dashboard</li>
              </ul>
            </Card>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">
              Go to Dashboard
            </Button>
            <Button variant="secondary" size="lg">
              Download App
            </Button>
          </div>
        </div>
      )
    }
  ];

  const currentStepData = steps[currentStep - 1];
  const isLastStep = currentStep === steps.length;
  const canProceed = currentStep === 1 ? formData.email && formData.password && formData.firstName : true;

  return (
    <>
      <Navigation />
      <main ref={pageRef} className="min-h-screen bg-bg-primary pt-16">
        <div className="max-w-4xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
              Join <span className="text-gradient">WarrantyAI</span>
            </h1>
            <p className="text-xl text-text-secondary">
              Start protecting your investments with smart warranty management
            </p>
          </div>

          {/* Progress Bar */}
          {currentStep < 5 && (
            <div className="mb-12">
              <div className="flex items-center justify-between mb-4">
                <span className="text-text-secondary">Step {currentStep} of 4</span>
                <span className="text-text-secondary">{Math.round((currentStep / 4) * 100)}% Complete</span>
              </div>
              <div className="w-full bg-bg-secondary rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-ai-blue to-ai-purple h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(currentStep / 4) * 100}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Step Content */}
          <Card variant="glass" className="p-8 mb-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                {currentStepData.title}
              </h2>
              <p className="text-text-secondary">
                {currentStepData.description}
              </p>
            </div>
            
            {currentStepData.component}
          </Card>

          {/* Navigation */}
          {currentStep < 5 && (
            <div className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1}
              >
                Previous
              </Button>
              <Button 
                variant="primary"
                onClick={() => {
                  if (currentStep === 4) {
                    handleSubmit();
                  } else {
                    setCurrentStep(currentStep + 1);
                  }
                }}
                disabled={!canProceed || isLoading}
              >
                {isLoading ? 'Creating Account...' : currentStep === 4 ? 'Create Account' : 'Next'}
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '../../components/ui/Button';
import { AnimationUtils } from '../../lib/animations';
import TypingEffect from '../../components/effects/TypingEffect';

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    plan: 'pro',
    agreeToTerms: false,
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const plans = [
    { id: 'free', name: 'Free', price: '$0', features: ['10 items', 'Basic reminders'] },
    { id: 'pro', name: 'Pro', price: '$7.99', features: ['Unlimited items', 'AI extraction', '3D visualization'] },
    { id: 'family', name: 'Family', price: '$15.99', features: ['Everything in Pro', '6 family members', 'Shared library'] },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsLoading(false);
    setShowSuccess(true);
    
    // Simulate redirect to dashboard after success
    setTimeout(() => {
      window.location.href = '/dashboard';
    }, 3000);
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="max-w-md mx-auto text-center">
          <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8">
            <div className="text-6xl mb-6">🎉</div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
              Welcome to WarrantyAI!
            </h1>
            <p className="text-gray-300 mb-6">
              Your account has been created successfully. You're being redirected to your dashboard...
            </p>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full animate-pulse" style={{ width: '100%' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="py-20 border-b border-slate-700/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-4">
              <TypingEffect text="Join WarrantyAI Today" speed={100} />
            </h1>
            <p className="text-xl text-gray-300">
              Start managing your warranties smarter. Get started in less than 2 minutes.
            </p>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-12">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                    step <= currentStep
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                      : 'bg-slate-700 text-gray-400'
                  }`}>
                    {step}
                  </div>
                  <span className={`ml-2 font-medium ${
                    step <= currentStep ? 'text-white' : 'text-gray-400'
                  }`}>
                    {step === 1 ? 'Account' : step === 2 ? 'Plan' : 'Confirm'}
                  </span>
                  {step < 3 && (
                    <div className={`w-16 h-1 mx-4 rounded-full transition-all duration-300 ${
                      step < currentStep ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-slate-700'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>

            {/* Form */}
            <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8">
              <form onSubmit={handleSubmit}>
                {/* Step 1: Account Information */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-blue-400 mb-6">Account Information</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="John"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neural-300 mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-neural-800/50 border border-neural-600/30 rounded-lg text-white placeholder-neural-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          placeholder="Doe"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neural-300 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-neural-800/50 border border-neural-600/30 rounded-lg text-white placeholder-neural-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="john@example.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neural-300 mb-2">
                        Password
                      </label>
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-neural-800/50 border border-neural-600/30 rounded-lg text-white placeholder-neural-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="••••••••"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neural-300 mb-2">
                        Confirm Password
                      </label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-neural-800/50 border border-neural-600/30 rounded-lg text-white placeholder-neural-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="••••••••"
                        required
                      />
                    </div>

                    <div className="flex justify-end">
                      <Button type="button" variant="primary" size="lg" onClick={nextStep}>
                        Continue
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Plan Selection */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-accent-400 mb-6">Choose Your Plan</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {plans.map((plan) => (
                        <div
                          key={plan.id}
                          className={`p-6 rounded-lg border-2 cursor-pointer transition-all duration-300 ${
                            formData.plan === plan.id
                              ? 'border-primary-500 bg-primary-500/10'
                              : 'border-neural-600/30 bg-neural-800/30 hover:border-primary-500/50'
                          }`}
                          onClick={() => setFormData(prev => ({ ...prev, plan: plan.id }))}
                        >
                          <div className="text-center">
                            <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                            <div className="text-2xl font-bold text-primary-400 mb-4">{plan.price}</div>
                            <ul className="space-y-2 text-sm text-neural-300">
                              {plan.features.map((feature, index) => (
                                <li key={index}>• {feature}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between">
                      <Button type="button" variant="secondary" size="lg" onClick={prevStep}>
                        Back
                      </Button>
                      <Button type="button" variant="primary" size="lg" onClick={nextStep}>
                        Continue
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Confirmation */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold text-cyber-400 mb-6">Confirm & Create Account</h2>
                    
                    <div className="bg-neural-800/30 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">Account Summary</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-neural-400">Name:</span>
                          <span className="text-white">{formData.firstName} {formData.lastName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neural-400">Email:</span>
                          <span className="text-white">{formData.email}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neural-400">Plan:</span>
                          <span className="text-primary-400 font-semibold">
                            {plans.find(p => p.id === formData.plan)?.name} - {plans.find(p => p.id === formData.plan)?.price}/month
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        name="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-primary-500 bg-neural-800 border-neural-600 rounded focus:ring-primary-500"
                        required
                      />
                      <label className="text-sm text-neural-300">
                        I agree to the{' '}
                        <Link href="/terms" className="text-primary-400 hover:underline">
                          Terms of Service
                        </Link>{' '}
                        and{' '}
                        <Link href="/privacy" className="text-primary-400 hover:underline">
                          Privacy Policy
                        </Link>
                      </label>
                    </div>

                    <div className="flex justify-between">
                      <Button type="button" variant="secondary" size="lg" onClick={prevStep}>
                        Back
                      </Button>
                      <Button 
                        type="submit" 
                        variant="primary" 
                        size="lg" 
                        glow
                        disabled={!formData.agreeToTerms || isLoading}
                      >
                        {isLoading ? 'Creating Account...' : 'Create Account'}
                      </Button>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Login Link */}
            <div className="text-center mt-8">
              <p className="text-neural-400">
                Already have an account?{' '}
                <Link href="/login" className="text-primary-400 hover:underline font-semibold">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

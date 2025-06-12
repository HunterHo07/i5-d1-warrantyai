'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import TypingEffect from '@/components/effects/TypingEffect';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showDemo, setShowDemo] = useState(false);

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
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    
    // Redirect to dashboard
    window.location.href = '/dashboard';
  };

  const handleDemoLogin = async () => {
    setShowDemo(true);
    setFormData({
      email: 'demo@warrantyai.com',
      password: '••••••••',
      rememberMe: false,
    });

    // Simulate demo login
    await new Promise(resolve => setTimeout(resolve, 1000));
    window.location.href = '/dashboard';
  };

  const handleGoogleLogin = () => {
    // Simulate Google OAuth
    console.log('Google login clicked');
    window.location.href = '/dashboard';
  };

  const handleAppleLogin = () => {
    // Simulate Apple OAuth
    console.log('Apple login clicked');
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="section-padding border-b border-neural-700/30">
        <div className="container-custom">
          <div className="max-w-md mx-auto text-center">
            <h1 className="text-4xl font-bold text-gradient mb-4">
              <TypingEffect text="Welcome Back" speed={100} />
            </h1>
            <p className="text-xl text-neural-300">
              Sign in to your WarrantyAI account
            </p>
          </div>
        </div>
      </div>

      {/* Login Form */}
      <div className="section-padding">
        <div className="container-custom">
          <div className="max-w-md mx-auto">
            <div className="card-3d">
              {/* Demo Banner */}
              <div className="mb-6 p-4 bg-gradient-to-r from-cyber-500/20 to-primary-500/20 border border-cyber-500/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">🚀</div>
                  <div>
                    <h3 className="font-semibold text-cyber-400">Try Demo Account</h3>
                    <p className="text-sm text-neural-300">Experience WarrantyAI without signing up</p>
                  </div>
                </div>
                <Button 
                  variant="cyber" 
                  size="sm" 
                  className="w-full mt-3"
                  onClick={handleDemoLogin}
                  disabled={showDemo}
                >
                  {showDemo ? 'Loading Demo...' : 'Access Demo Account'}
                </Button>
              </div>

              <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-neural-600/30"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-neural-800 text-neural-400">Or continue with email</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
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
                    placeholder="Enter your email"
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
                    placeholder="Enter your password"
                    required
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-primary-500 bg-neural-800 border-neural-600 rounded focus:ring-primary-500"
                    />
                    <label className="text-sm text-neural-300">Remember me</label>
                  </div>
                  <Link href="/forgot-password" className="text-sm text-primary-400 hover:underline">
                    Forgot password?
                  </Link>
                </div>

                <Button 
                  type="submit" 
                  variant="primary" 
                  size="lg" 
                  className="w-full"
                  glow
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>
              </form>

              {/* Social Login */}
              <div className="mt-6">
                <div className="relative mb-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-neural-600/30"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-neural-800 text-neural-400">Or sign in with</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="flex items-center justify-center px-4 py-3 bg-neural-800/50 border border-neural-600/30 rounded-lg text-white hover:bg-neural-700/50 transition-colors duration-300"
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Google
                  </button>
                  <button
                    type="button"
                    onClick={handleAppleLogin}
                    className="flex items-center justify-center px-4 py-3 bg-neural-800/50 border border-neural-600/30 rounded-lg text-white hover:bg-neural-700/50 transition-colors duration-300"
                  >
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                    Apple
                  </button>
                </div>
              </div>

              {/* Sign Up Link */}
              <div className="text-center mt-8">
                <p className="text-neural-400">
                  Don't have an account?{' '}
                  <Link href="/sign-up" className="text-primary-400 hover:underline font-semibold">
                    Sign up for free
                  </Link>
                </p>
              </div>
            </div>

            {/* Security Notice */}
            <div className="mt-8 text-center">
              <div className="inline-flex items-center space-x-2 text-sm text-neural-400">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
                </svg>
                <span>Your data is protected with bank-level security</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect, useRef } from 'react';
import { animations } from '@/lib/gsap';
import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function DemoPage() {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [extractedData, setExtractedData] = useState(null);
  const demoRef = useRef(null);

  useEffect(() => {
    if (demoRef.current) {
      animations.fadeIn(demoRef.current, { delay: 0.3 });
    }
  }, []);

  const simulateAIProcessing = async () => {
    setIsProcessing(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock extracted data
    setExtractedData({
      productName: "iPhone 15 Pro",
      brand: "Apple",
      model: "A3108",
      serialNumber: "F2LW48XKPQ",
      purchaseDate: "2024-01-15",
      warrantyExpiry: "2025-01-15",
      retailer: "Apple Store",
      price: 999.00,
      category: "Electronics"
    });
    
    setIsProcessing(false);
    setCurrentLevel(2);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      simulateAIProcessing();
    }
  };

  const demoLevels = [
    {
      title: "Level 1: Upload Receipt",
      description: "Start by uploading a receipt photo or document",
      component: (
        <div className="text-center">
          <div className="border-2 border-dashed border-ai-blue/50 rounded-xl p-12 mb-6 hover:border-ai-blue transition-colors">
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileUpload}
              className="hidden"
              id="receipt-upload"
            />
            <label htmlFor="receipt-upload" className="cursor-pointer">
              <div className="w-16 h-16 bg-gradient-to-r from-ai-blue to-ai-purple rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">Upload Receipt</h3>
              <p className="text-text-secondary">Click to upload or drag and drop</p>
              <p className="text-sm text-text-muted mt-2">Supports JPG, PNG, PDF</p>
            </label>
          </div>
          
          {uploadedFile && (
            <div className="glass-card p-4 rounded-lg">
              <p className="text-text-primary">Uploaded: {uploadedFile.name}</p>
            </div>
          )}
        </div>
      )
    },
    {
      title: "Level 2: AI Processing",
      description: "Our AI extracts product and warranty information",
      component: (
        <div className="text-center">
          {isProcessing ? (
            <div className="space-y-6">
              <div className="w-20 h-20 bg-gradient-to-r from-ai-blue to-ai-purple rounded-full flex items-center justify-center mx-auto animate-pulse">
                <svg className="w-10 h-10 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-text-primary">Processing Receipt...</h3>
              <div className="space-y-2">
                <div className="text-text-secondary">🔍 Analyzing image quality</div>
                <div className="text-text-secondary">🤖 Extracting text with OCR</div>
                <div className="text-text-secondary">📱 Identifying product details</div>
                <div className="text-text-secondary">📅 Finding warranty information</div>
              </div>
            </div>
          ) : extractedData ? (
            <div className="space-y-6">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-text-primary">Extraction Complete!</h3>
              
              <Card variant="glass" className="p-6 text-left">
                <h4 className="text-lg font-semibold text-text-primary mb-4">Extracted Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-text-secondary">Product:</span>
                    <div className="text-text-primary font-medium">{extractedData.productName}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary">Brand:</span>
                    <div className="text-text-primary font-medium">{extractedData.brand}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary">Purchase Date:</span>
                    <div className="text-text-primary font-medium">{extractedData.purchaseDate}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary">Warranty Expires:</span>
                    <div className="text-ai-blue font-medium">{extractedData.warrantyExpiry}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary">Price:</span>
                    <div className="text-text-primary font-medium">${extractedData.price}</div>
                  </div>
                  <div>
                    <span className="text-text-secondary">Retailer:</span>
                    <div className="text-text-primary font-medium">{extractedData.retailer}</div>
                  </div>
                </div>
              </Card>
              
              <Button onClick={() => setCurrentLevel(3)} variant="primary">
                Continue to Dashboard
              </Button>
            </div>
          ) : null}
        </div>
      )
    },
    {
      title: "Level 3: Dashboard View",
      description: "See your warranty in the unified dashboard",
      component: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <Card variant="glass" className="p-4 text-center">
              <div className="text-2xl font-bold text-ai-blue">1</div>
              <div className="text-text-secondary">Active Warranties</div>
            </Card>
            <Card variant="glass" className="p-4 text-center">
              <div className="text-2xl font-bold text-yellow-400">0</div>
              <div className="text-text-secondary">Expiring Soon</div>
            </Card>
            <Card variant="glass" className="p-4 text-center">
              <div className="text-2xl font-bold text-green-400">365</div>
              <div className="text-text-secondary">Days Remaining</div>
            </Card>
          </div>
          
          <Card variant="glass" className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-semibold text-text-primary">Recent Items</h4>
              <span className="text-sm text-ai-blue">View All</span>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg">
                <div className="w-12 h-12 bg-gradient-to-r from-ai-blue to-ai-purple rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <div className="text-text-primary font-medium">{extractedData?.productName}</div>
                  <div className="text-text-secondary text-sm">Expires: {extractedData?.warrantyExpiry}</div>
                </div>
                <div className="text-green-400 text-sm font-medium">Active</div>
              </div>
            </div>
          </Card>
          
          <div className="text-center">
            <Button onClick={() => setCurrentLevel(4)} variant="primary">
              Test Claim Assistant
            </Button>
          </div>
        </div>
      )
    },
    {
      title: "Level 4: Claim Assistant",
      description: "Get help with warranty claims",
      component: (
        <div className="space-y-6">
          <Card variant="glass" className="p-6">
            <h4 className="text-lg font-semibold text-text-primary mb-4">Claim Assistant</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-ai-blue rounded-full flex items-center justify-center text-white text-sm font-bold">1</div>
                <div>
                  <div className="text-text-primary font-medium">Describe the Issue</div>
                  <div className="text-text-secondary text-sm">What problem are you experiencing?</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
                <div>
                  <div className="text-text-primary font-medium">Gather Documentation</div>
                  <div className="text-text-secondary text-sm">We'll help you collect required documents</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
                <div>
                  <div className="text-text-primary font-medium">Submit Claim</div>
                  <div className="text-text-secondary text-sm">Pre-filled forms and direct submission</div>
                </div>
              </div>
            </div>
          </Card>
          
          <div className="text-center">
            <Button onClick={() => setCurrentLevel(5)} variant="primary">
              Complete Demo
            </Button>
          </div>
        </div>
      )
    },
    {
      title: "Demo Complete!",
      description: "You've experienced the full WarrantyAI workflow",
      component: (
        <div className="text-center space-y-6">
          <div className="w-20 h-20 bg-gradient-to-r from-ai-blue to-ai-purple rounded-full flex items-center justify-center mx-auto">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h3 className="text-2xl font-bold text-text-primary">Congratulations!</h3>
          <p className="text-text-secondary max-w-md mx-auto">
            You've successfully completed the WarrantyAI demo. Ready to protect your investments?
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="lg">
              Start Free Trial
            </Button>
            <Button variant="secondary" size="lg" onClick={() => {setCurrentLevel(1); setExtractedData(null); setUploadedFile(null);}}>
              Try Demo Again
            </Button>
          </div>
        </div>
      )
    }
  ];

  const currentDemo = demoLevels[currentLevel - 1];

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-bg-primary pt-16">
        <div ref={demoRef} className="max-w-4xl mx-auto px-6 py-16">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-text-primary mb-6">
              Interactive <span className="text-gradient">Demo</span>
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Experience how WarrantyAI transforms warranty management with AI-powered scanning and smart reminders.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <span className="text-text-secondary">Progress</span>
              <span className="text-text-secondary">{currentLevel}/5</span>
            </div>
            <div className="w-full bg-bg-secondary rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-ai-blue to-ai-purple h-2 rounded-full transition-all duration-500"
                style={{ width: `${(currentLevel / 5) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Demo Content */}
          <Card variant="glass" className="p-8 mb-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-text-primary mb-2">
                {currentDemo.title}
              </h2>
              <p className="text-text-secondary">
                {currentDemo.description}
              </p>
            </div>
            
            {currentDemo.component}
          </Card>

          {/* Navigation */}
          <div className="flex justify-between">
            <Button 
              variant="outline" 
              onClick={() => setCurrentLevel(Math.max(1, currentLevel - 1))}
              disabled={currentLevel === 1}
            >
              Previous
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setCurrentLevel(Math.min(5, currentLevel + 1))}
              disabled={currentLevel === 5}
            >
              Next
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../../components/ui/Button';
import { AnimationUtils } from '../../lib/animations';

export default function DemoPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [extractedData, setExtractedData] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadAreaRef = useRef<HTMLDivElement>(null);

  const steps = [
    'Upload Receipt',
    'AI Processing',
    'Data Extraction',
    'Warranty Dashboard'
  ];

  useEffect(() => {
    if (uploadAreaRef.current) {
      AnimationUtils.fadeInUp(uploadAreaRef.current, { delay: 0.3 });
    }
  }, []);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setCurrentStep(1);
    simulateUpload(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const simulateUpload = async (file: File) => {
    setIsProcessing(true);
    
    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(resolve => setTimeout(resolve, 150));
      setUploadProgress(i);
    }
    
    setCurrentStep(2);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Simulate AI processing
    setCurrentStep(3);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate extracted data based on file name
    const mockDataOptions = {
      'iPhone 15 Pro Receipt': {
        product: 'iPhone 15 Pro',
        brand: 'Apple',
        model: 'A3108',
        serialNumber: 'F2LW48XHQM',
        purchaseDate: '2024-01-15',
        warrantyPeriod: '1 year',
        warrantyExpiry: '2025-01-15',
        retailer: 'Apple Store',
        price: '$1,199.00',
        category: 'Electronics',
        confidence: 99,
        features: ['Water Resistant', 'Face ID', '5G Capable'],
        claimInstructions: 'Contact Apple Support or visit Apple Store',
      },
      'Samsung Refrigerator': {
        product: 'Samsung French Door Refrigerator',
        brand: 'Samsung',
        model: 'RF28T5001SR',
        serialNumber: 'SN123456789',
        purchaseDate: '2023-06-10',
        warrantyPeriod: '10 years (compressor)',
        warrantyExpiry: '2033-06-10',
        retailer: 'Home Depot',
        price: '$2,299.00',
        category: 'Home Appliances',
        confidence: 97,
        features: ['Energy Star', 'Ice Maker', 'Smart Features'],
        claimInstructions: 'Call Samsung Customer Service: 1-800-SAMSUNG',
      },
      'Tesla Service Record': {
        product: 'Tesla Model 3 Service',
        brand: 'Tesla',
        model: 'Model 3',
        serialNumber: 'VIN5YJ3E1EA4KF123456',
        purchaseDate: '2024-02-20',
        warrantyPeriod: '1 year service warranty',
        warrantyExpiry: '2025-02-20',
        retailer: 'Tesla Service Center',
        price: '$850.00',
        category: 'Vehicles',
        confidence: 95,
        features: ['Battery Service', 'Software Update', 'Brake Inspection'],
        claimInstructions: 'Schedule service through Tesla app or website',
      },
      'Organic Milk Receipt': {
        product: 'Organic Whole Milk',
        brand: 'Horizon Organic',
        model: 'Half Gallon',
        serialNumber: 'LOT240315A',
        purchaseDate: '2024-03-15',
        warrantyPeriod: '7 days freshness guarantee',
        warrantyExpiry: '2024-03-22',
        retailer: 'Whole Foods Market',
        price: '$4.99',
        category: 'Food & Consumables',
        confidence: 92,
        features: ['Organic Certified', 'rBST Free', 'Vitamin D Added'],
        claimInstructions: 'Return to store with receipt for full refund',
      },
    };

    const fileName = file.name.replace(' Receipt', '').replace('.pdf', '').replace('.jpg', '').replace('.png', '');
    const mockData = mockDataOptions[fileName as keyof typeof mockDataOptions] || mockDataOptions['iPhone 15 Pro Receipt'];
    
    setExtractedData(mockData);
    setCurrentStep(4);
    setIsProcessing(false);
  };

  const resetDemo = () => {
    setCurrentStep(0);
    setUploadProgress(0);
    setExtractedData(null);
    setIsProcessing(false);
    setSelectedFile(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900">
      {/* Header */}
      <div className="py-20 border-b border-slate-700/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
                WarrantyAI Demo
              </h1>
              <p className="text-gray-300">
                Experience the power of AI-driven warranty management
              </p>
            </div>
            <Button variant="secondary" onClick={resetDemo}>
              Reset Demo
            </Button>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-12">
            <div className="flex items-center space-x-4">
              {steps.map((step, index) => (
                <div key={index} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                    index <= currentStep
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                      : 'bg-slate-700 text-gray-400'
                  }`}>
                    {index + 1}
                  </div>
                  <span className={`ml-2 font-medium ${
                    index <= currentStep ? 'text-white' : 'text-gray-400'
                  }`}>
                    {step}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-4 rounded-full transition-all duration-300 ${
                      index < currentStep ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-slate-700'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Demo Content */}
          <div className="max-w-4xl mx-auto">
            {currentStep === 0 && (
              <div ref={uploadAreaRef} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 text-center">
                <h2 className="text-2xl font-bold text-blue-400 mb-6">
                  Upload Your Receipt
                </h2>
                <div
                  className="border-2 border-dashed border-blue-500/30 rounded-xl p-12 hover:border-blue-500/60 transition-colors duration-300 cursor-pointer"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="text-6xl mb-4">📄</div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Drag & drop your receipt here
                  </h3>
                  <p className="text-gray-300 mb-6">
                    Or click to browse files. Supports JPG, PNG, PDF formats.
                  </p>
                  <Button variant="primary" size="lg">
                    Choose File
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,.pdf"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFileSelect(file);
                    }}
                  />
                </div>
                
                {/* Sample Files */}
                <div className="mt-8">
                  <p className="text-gray-400 mb-4">Or try with sample receipts:</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { name: 'iPhone 15 Pro Receipt', type: 'Electronics', icon: '📱', value: '$1,199' },
                      { name: 'Samsung Refrigerator', type: 'Home Appliance', icon: '🏠', value: '$2,299' },
                      { name: 'Tesla Service Record', type: 'Vehicle', icon: '🚗', value: '$850' },
                      { name: 'Organic Milk Receipt', type: 'Food & Consumables', icon: '🥛', value: '$4.99' },
                      { name: 'MacBook Pro Receipt', type: 'Electronics', icon: '💻', value: '$2,499' },
                      { name: 'Dyson Vacuum Receipt', type: 'Home Appliance', icon: '🌪️', value: '$549' },
                      { name: 'Michelin Tires Receipt', type: 'Vehicle', icon: '🛞', value: '$800' },
                      { name: 'Vitamin Supplements', type: 'Food & Consumables', icon: '💊', value: '$29.99' },
                    ].map((sample, index) => (
                      <button
                        key={index}
                        onClick={() => handleFileSelect(new File([''], sample.name))}
                        className="p-4 bg-slate-800/50 rounded-lg border border-slate-600/30 hover:border-blue-500/50 transition-all duration-300 group"
                      >
                        <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">{sample.icon}</div>
                        <div className="font-semibold text-white text-sm">{sample.name}</div>
                        <div className="text-xs text-gray-400 mb-1">{sample.type}</div>
                        <div className="text-xs text-blue-400 font-semibold">{sample.value}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 text-center">
                <h2 className="text-2xl font-bold text-blue-400 mb-6">
                  Uploading Receipt
                </h2>
                <div className="text-4xl mb-6">📤</div>
                <div className="w-full bg-slate-700 rounded-full h-4 mb-4">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <p className="text-gray-300">
                  Uploading {selectedFile?.name}... {uploadProgress}%
                </p>
              </div>
            )}

            {currentStep === 2 && (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 text-center">
                <h2 className="text-2xl font-bold text-purple-400 mb-6">
                  AI Processing
                </h2>
                <div className="text-4xl mb-6 animate-pulse">🤖</div>
                <p className="text-gray-300 mb-6">
                  Our AI is analyzing your receipt and extracting warranty information...
                </p>
                <div className="flex justify-center space-x-2">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    ></div>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 text-center">
                <h2 className="text-2xl font-bold text-cyan-400 mb-6">
                  Extracting Data
                </h2>
                <div className="text-4xl mb-6">🔍</div>
                <p className="text-gray-300 mb-6">
                  Identifying product details, warranty terms, and expiration dates...
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    'Product Recognition',
                    'Warranty Detection',
                    'Date Extraction'
                  ].map((process, index) => (
                    <div key={index} className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/30">
                      <div className="w-6 h-6 bg-cyan-500 rounded-full mx-auto mb-2 animate-pulse"></div>
                      <div className="text-sm text-cyan-400">{process}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 4 && extractedData && (
              <div className="space-y-8">
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8">
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-6 text-center">
                    Warranty Dashboard
                  </h2>
                  
                  {/* Extracted Data */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-blue-400">Product Information</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Product:</span>
                          <span className="text-white font-semibold">{extractedData.product}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Brand:</span>
                          <span className="text-white">{extractedData.brand}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Model:</span>
                          <span className="text-white">{extractedData.model}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Serial Number:</span>
                          <span className="text-white font-mono text-sm">{extractedData.serialNumber}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Price:</span>
                          <span className="text-cyan-400 font-semibold">{extractedData.price}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-purple-400">Warranty Details</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Purchase Date:</span>
                          <span className="text-white">{extractedData.purchaseDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Warranty Period:</span>
                          <span className="text-white">{extractedData.warrantyPeriod}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Expires:</span>
                          <span className="text-yellow-400 font-semibold">{extractedData.warrantyExpiry}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Retailer:</span>
                          <span className="text-white">{extractedData.retailer}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">AI Confidence:</span>
                          <span className="text-cyan-400 font-semibold">{extractedData.confidence}%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Additional Features */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 bg-blue-500/5 border-blue-500/20">
                      <h4 className="text-lg font-semibold text-blue-400 mb-4">Product Features</h4>
                      <div className="space-y-2">
                        {extractedData.features?.map((feature: string, index: number) => (
                          <div key={index} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-gray-300 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6 bg-purple-500/5 border-purple-500/20">
                      <h4 className="text-lg font-semibold text-purple-400 mb-4">Claim Instructions</h4>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {extractedData.claimInstructions}
                      </p>
                      <div className="mt-4">
                        <Button variant="secondary" size="sm" className="w-full">
                          View Full Instructions
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => window.location.href = '/dashboard'}
                    >
                      Save to Dashboard
                    </Button>
                    <Button
                      variant="secondary"
                      size="lg"
                      onClick={() => console.log('Set reminders clicked')}
                    >
                      Set Reminders
                    </Button>
                    <Button
                      variant="cyber"
                      size="lg"
                      onClick={() => console.log('3D view clicked')}
                    >
                      View in 3D
                    </Button>
                  </div>
                </div>

                {/* Success Message */}
                <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 text-center bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-cyan-500/30">
                  <div className="text-4xl mb-4">✅</div>
                  <h3 className="text-xl font-bold text-cyan-400 mb-2">
                    Warranty Successfully Added!
                  </h3>
                  <p className="text-gray-300">
                    Your warranty has been processed and added to your dashboard. 
                    You'll receive reminders before expiration.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

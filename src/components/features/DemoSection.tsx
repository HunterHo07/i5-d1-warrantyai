'use client';

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { 
  Scan, 
  Upload, 
  CheckCircle, 
  Smartphone, 
  Car, 
  Home, 
  Zap,
  Play,
  Pause,
  RotateCcw,
  Eye,
  Brain,
  Shield,
  Calendar,
  DollarSign,
  AlertTriangle
} from 'lucide-react';

const DemoSection: React.FC = () => {
  const [activeDemo, setActiveDemo] = useState('scanner');
  const [scanProgress, setScanProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const demoRef = useRef<HTMLDivElement>(null);

  const demos = [
    {
      id: 'scanner',
      title: 'Receipt Scanner',
      description: 'Upload a receipt and watch AI extract warranty information',
      icon: Scan,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'dashboard',
      title: 'Smart Dashboard',
      description: 'See all your warranties organized and tracked',
      icon: Eye,
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'ai-chat',
      title: 'AI Assistant',
      description: 'Chat with AI about your warranties and claims',
      icon: Brain,
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: '3d-inventory',
      title: '3D Inventory',
      description: 'Visualize your items in 3D space',
      icon: Shield,
      color: 'from-orange-500 to-red-500'
    }
  ];

  const mockWarranties = [
    {
      id: 1,
      name: 'iPhone 15 Pro',
      brand: 'Apple',
      category: 'electronics',
      status: 'active',
      expiresIn: 245,
      value: 999,
      icon: Smartphone,
      color: 'from-blue-500 to-purple-600'
    },
    {
      id: 2,
      name: 'Tesla Model 3',
      brand: 'Tesla',
      category: 'automotive',
      status: 'active',
      expiresIn: 1095,
      value: 47240,
      icon: Car,
      color: 'from-green-500 to-blue-600'
    },
    {
      id: 3,
      name: 'Dyson V15',
      brand: 'Dyson',
      category: 'home',
      status: 'expiring',
      expiresIn: 15,
      value: 749,
      icon: Home,
      color: 'from-orange-500 to-red-600'
    }
  ];

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setScanResult(null);

    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          setScanResult({
            retailer: 'Apple Store',
            date: '2023-09-22',
            total: 999,
            item: 'iPhone 15 Pro',
            warranty: '1 Year Limited Warranty',
            confidence: 95
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const resetDemo = () => {
    setScanProgress(0);
    setIsScanning(false);
    setScanResult(null);
  };

  const renderScannerDemo = () => (
    <div className="space-y-6">
      {/* Upload Area */}
      <div className={cn(
        'border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300',
        isScanning ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
      )}>
        <Upload className={cn(
          'w-12 h-12 mx-auto mb-4 transition-colors',
          isScanning ? 'text-primary animate-pulse' : 'text-text-secondary'
        )} />
        <h3 className="text-lg font-semibold text-text-primary mb-2">
          {isScanning ? 'Scanning Receipt...' : 'Upload Receipt'}
        </h3>
        <p className="text-text-secondary mb-4">
          {isScanning ? 'AI is extracting warranty information' : 'Drag & drop or click to upload'}
        </p>
        
        {!isScanning && !scanResult && (
          <Button onClick={startScan} variant="primary">
            <Scan className="w-4 h-4 mr-2" />
            Try Demo Scan
          </Button>
        )}

        {isScanning && (
          <div className="space-y-3">
            <div className="w-full bg-border rounded-full h-2 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
            <p className="text-sm text-primary font-medium">{scanProgress}% Complete</p>
          </div>
        )}
      </div>

      {/* Scan Result */}
      {scanResult && (
        <Card variant="glass" className="animate-in">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <CheckCircle className="w-6 h-6 text-success" />
              <h3 className="text-lg font-semibold text-text-primary">Scan Complete!</h3>
              <span className="text-sm text-accent font-medium">{scanResult.confidence}% Confidence</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-text-secondary">Retailer</p>
                <p className="font-medium text-text-primary">{scanResult.retailer}</p>
              </div>
              <div>
                <p className="text-sm text-text-secondary">Purchase Date</p>
                <p className="font-medium text-text-primary">{scanResult.date}</p>
              </div>
              <div>
                <p className="text-sm text-text-secondary">Item</p>
                <p className="font-medium text-text-primary">{scanResult.item}</p>
              </div>
              <div>
                <p className="text-sm text-text-secondary">Total</p>
                <p className="font-medium text-text-primary">${scanResult.total}</p>
              </div>
            </div>
            
            <div className="bg-success/10 border border-success/20 rounded-lg p-3 mb-4">
              <p className="text-sm text-success font-medium">✓ {scanResult.warranty}</p>
            </div>
            
            <div className="flex space-x-3">
              <Button variant="primary" size="sm">Add to Inventory</Button>
              <Button variant="ghost" size="sm" onClick={resetDemo}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );

  const renderDashboardDemo = () => (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="glass rounded-lg p-4 text-center">
          <div className="text-2xl font-bold gradient-text">12</div>
          <div className="text-sm text-text-secondary">Active Warranties</div>
        </div>
        <div className="glass rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-success">$15,420</div>
          <div className="text-sm text-text-secondary">Total Value</div>
        </div>
        <div className="glass rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-warning">2</div>
          <div className="text-sm text-text-secondary">Expiring Soon</div>
        </div>
      </div>

      {/* Warranty Items */}
      <div className="space-y-3">
        {mockWarranties.map((warranty) => {
          const Icon = warranty.icon;
          return (
            <div key={warranty.id} className="glass rounded-lg p-4 hover:bg-surface/60 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={cn(
                    'w-10 h-10 rounded-lg flex items-center justify-center',
                    `bg-gradient-to-br ${warranty.color}`
                  )}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary">{warranty.name}</h4>
                    <p className="text-sm text-text-secondary">{warranty.brand}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={cn(
                    'text-sm font-medium mb-1',
                    warranty.status === 'active' ? 'text-success' : 'text-warning'
                  )}>
                    {warranty.expiresIn} days left
                  </div>
                  <div className="text-sm text-text-secondary">${warranty.value.toLocaleString()}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderAIChatDemo = () => (
    <div className="space-y-4">
      <div className="glass rounded-lg p-4 max-h-64 overflow-y-auto space-y-3">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <div className="bg-surface rounded-lg p-3 max-w-xs">
            <p className="text-sm text-text-primary">Hi! I'm your warranty assistant. How can I help you today?</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3 justify-end">
          <div className="bg-primary rounded-lg p-3 max-w-xs">
            <p className="text-sm text-white">When does my iPhone warranty expire?</p>
          </div>
          <div className="w-8 h-8 bg-text-secondary rounded-full" />
        </div>
        
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <div className="bg-surface rounded-lg p-3 max-w-xs">
            <p className="text-sm text-text-primary">Your iPhone 15 Pro warranty expires on September 22, 2024 (245 days from now). Would you like me to set up a reminder?</p>
          </div>
        </div>
      </div>
      
      <div className="flex space-x-2">
        <input 
          type="text" 
          placeholder="Ask about your warranties..."
          className="flex-1 bg-surface border border-border rounded-lg px-3 py-2 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
        />
        <Button variant="primary" size="sm">Send</Button>
      </div>
    </div>
  );

  const render3DDemo = () => (
    <div className="space-y-4">
      <div className="aspect-video bg-gradient-to-br from-surface to-background rounded-lg border border-border overflow-hidden relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Shield className="w-16 h-16 text-primary mx-auto mb-4 animate-pulse" />
            <h3 className="text-lg font-semibold text-text-primary mb-2">3D Room View</h3>
            <p className="text-sm text-text-secondary">Interactive 3D visualization coming soon</p>
          </div>
        </div>
        
        {/* Floating warranty indicators */}
        <div className="absolute top-4 left-4 bg-success/20 border border-success/50 rounded-lg px-2 py-1">
          <span className="text-xs text-success font-medium">iPhone - Active</span>
        </div>
        <div className="absolute bottom-4 right-4 bg-warning/20 border border-warning/50 rounded-lg px-2 py-1">
          <span className="text-xs text-warning font-medium">TV - Expiring</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <Button variant="ghost" size="sm">
          <Eye className="w-4 h-4 mr-2" />
          Room View
        </Button>
        <Button variant="ghost" size="sm">
          <Calendar className="w-4 h-4 mr-2" />
          Timeline
        </Button>
      </div>
    </div>
  );

  const renderActiveDemo = () => {
    switch (activeDemo) {
      case 'scanner':
        return renderScannerDemo();
      case 'dashboard':
        return renderDashboardDemo();
      case 'ai-chat':
        return renderAIChatDemo();
      case '3d-inventory':
        return render3DDemo();
      default:
        return renderScannerDemo();
    }
  };

  return (
    <section 
      ref={demoRef}
      className="py-20 bg-gradient-to-b from-surface to-background relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-xl flex items-center justify-center animate-glow">
              <Play className="w-6 h-6 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            See It In Action
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Experience the power of WarrantyAI with our interactive demos. Try each feature and see how easy warranty management can be.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Demo Navigation */}
          <div className="space-y-4">
            {demos.map((demo) => {
              const Icon = demo.icon;
              return (
                <button
                  key={demo.id}
                  onClick={() => setActiveDemo(demo.id)}
                  className={cn(
                    'w-full text-left p-4 rounded-xl border transition-all duration-300',
                    activeDemo === demo.id
                      ? 'border-primary bg-primary/10 shadow-glow'
                      : 'border-border bg-surface hover:border-primary/50 hover:bg-surface/80'
                  )}
                >
                  <div className="flex items-center space-x-3">
                    <div className={cn(
                      'w-10 h-10 rounded-lg flex items-center justify-center',
                      `bg-gradient-to-br ${demo.color}`,
                      activeDemo === demo.id ? 'scale-110' : ''
                    )}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className={cn(
                        'font-semibold transition-colors',
                        activeDemo === demo.id ? 'text-primary' : 'text-text-primary'
                      )}>
                        {demo.title}
                      </h3>
                      <p className="text-sm text-text-secondary">
                        {demo.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Demo Content */}
          <div className="lg:col-span-2">
            <Card variant="glass" className="h-full">
              <div className="p-6">
                {renderActiveDemo()}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;

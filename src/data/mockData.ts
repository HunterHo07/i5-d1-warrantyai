import { WarrantyItem, UserProfile, DemoData, ReceiptScanResult } from '@/lib/types';
import { generateId } from '@/lib/utils';

// Mock warranty items for demos
export const mockWarranties: WarrantyItem[] = [
  {
    id: generateId(),
    name: 'iPhone 15 Pro',
    brand: 'Apple',
    model: 'A3108',
    serialNumber: 'F2LW48XHQM',
    purchaseDate: new Date('2023-09-22'),
    warrantyExpiration: new Date('2024-09-22'),
    category: 'electronics',
    retailer: 'Apple Store',
    price: 999,
    receiptImage: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=300&fit=crop',
    status: 'active',
    reminders: [],
    claims: [],
    tags: ['smartphone', 'premium'],
    notes: 'Purchased with AppleCare+',
    createdAt: new Date('2023-09-22'),
    updatedAt: new Date('2023-09-22'),
  },
  {
    id: generateId(),
    name: 'MacBook Pro 16"',
    brand: 'Apple',
    model: 'M3 Pro',
    serialNumber: 'C02ZX1XJMD6T',
    purchaseDate: new Date('2023-11-07'),
    warrantyExpiration: new Date('2024-11-07'),
    category: 'electronics',
    retailer: 'Best Buy',
    price: 2499,
    receiptImage: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop',
    status: 'active',
    reminders: [],
    claims: [],
    tags: ['laptop', 'work'],
    notes: 'Extended warranty purchased',
    createdAt: new Date('2023-11-07'),
    updatedAt: new Date('2023-11-07'),
  },
  {
    id: generateId(),
    name: 'Samsung 65" QLED TV',
    brand: 'Samsung',
    model: 'QN65Q80C',
    serialNumber: 'QN65Q80CAFXZA',
    purchaseDate: new Date('2023-03-15'),
    warrantyExpiration: new Date('2025-03-15'),
    category: 'electronics',
    retailer: 'Amazon',
    price: 1299,
    receiptImage: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop',
    status: 'active',
    reminders: [],
    claims: [],
    tags: ['tv', 'entertainment'],
    notes: '2-year manufacturer warranty',
    createdAt: new Date('2023-03-15'),
    updatedAt: new Date('2023-03-15'),
  },
  {
    id: generateId(),
    name: 'Dyson V15 Detect',
    brand: 'Dyson',
    model: 'V15',
    serialNumber: 'DY-V15-2023-001',
    purchaseDate: new Date('2023-06-10'),
    warrantyExpiration: new Date('2025-06-10'),
    category: 'home',
    retailer: 'Dyson Store',
    price: 749,
    receiptImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    status: 'active',
    reminders: [],
    claims: [],
    tags: ['vacuum', 'cleaning'],
    notes: 'Includes 5 attachments',
    createdAt: new Date('2023-06-10'),
    updatedAt: new Date('2023-06-10'),
  },
  {
    id: generateId(),
    name: 'Tesla Model 3',
    brand: 'Tesla',
    model: 'Model 3 Long Range',
    serialNumber: 'TM3LR2023001',
    purchaseDate: new Date('2023-01-20'),
    warrantyExpiration: new Date('2027-01-20'),
    category: 'automotive',
    retailer: 'Tesla',
    price: 47240,
    receiptImage: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop',
    status: 'active',
    reminders: [],
    claims: [],
    tags: ['electric', 'vehicle'],
    notes: '4-year/50,000-mile warranty',
    createdAt: new Date('2023-01-20'),
    updatedAt: new Date('2023-01-20'),
  },
];

// Mock user profile for demo
export const mockUser: UserProfile = {
  id: 'demo-user',
  email: 'demo@warrantyai.com',
  name: 'Demo User',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
  preferences: {
    notifications: true,
    reminderDays: [30, 7, 1],
    categories: ['electronics', 'home', 'automotive'],
    theme: 'dark',
    language: 'en',
    timezone: 'America/New_York',
  },
  subscription: {
    plan: 'pro',
    status: 'active',
    expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    features: ['unlimited_items', 'ai_extraction', 'email_sync', '3d_inventory'],
  },
  stats: {
    totalItems: 12,
    totalValue: 15420,
    moneySaved: 2340,
    claimsSuccessful: 3,
    activeWarranties: 8,
    expiringThisMonth: 2,
  },
  createdAt: new Date('2023-01-15'),
  lastLoginAt: new Date(),
};

// Mock receipt scan results
export const mockScanResults: ReceiptScanResult[] = [
  {
    id: generateId(),
    confidence: 95,
    extractedData: {
      retailer: 'Apple Store',
      date: '2023-09-22',
      total: 999,
      items: [
        {
          name: 'iPhone 15 Pro',
          price: 999,
          quantity: 1,
          category: 'electronics',
        },
      ],
      warranty: {
        duration: '1 year',
        type: 'Limited Warranty',
        coverage: ['Manufacturing defects', 'Hardware failures'],
      },
    },
    suggestedWarranties: [mockWarranties[0]],
    processingTime: 2.3,
  },
  {
    id: generateId(),
    confidence: 88,
    extractedData: {
      retailer: 'Best Buy',
      date: '2023-11-07',
      total: 2499,
      items: [
        {
          name: 'MacBook Pro 16"',
          price: 2499,
          quantity: 1,
          category: 'electronics',
        },
      ],
      warranty: {
        duration: '1 year',
        type: 'Limited Warranty',
        coverage: ['Manufacturing defects', 'Hardware failures'],
      },
    },
    suggestedWarranties: [mockWarranties[1]],
    processingTime: 1.8,
  },
];

// Demo data for different sections
export const demoData: DemoData[] = [
  {
    id: 'receipt-scanner',
    title: 'Receipt Scanner Demo',
    description: 'Upload a receipt and watch AI extract warranty information',
    category: 'AI Features',
    demoType: 'scanner',
    mockData: mockScanResults[0],
    previewImage: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=300&fit=crop',
    isInteractive: true,
  },
  {
    id: 'warranty-dashboard',
    title: 'Warranty Dashboard',
    description: 'See all your warranties organized and tracked',
    category: 'Dashboard',
    demoType: 'dashboard',
    mockData: mockWarranties,
    isInteractive: true,
  },
  {
    id: '3d-inventory',
    title: '3D Inventory Viewer',
    description: 'Visualize your warranties in 3D space',
    category: '3D Visualization',
    demoType: '3d-inventory',
    mockData: mockWarranties,
    isInteractive: true,
  },
  {
    id: 'ai-assistant',
    title: 'AI Chat Assistant',
    description: 'Chat with AI about your warranties',
    category: 'AI Features',
    demoType: 'ai-chat',
    mockData: {
      messages: [
        {
          id: '1',
          type: 'ai',
          message: 'Hi! I\'m your warranty assistant. How can I help you today?',
          timestamp: new Date(),
        },
        {
          id: '2',
          type: 'user',
          message: 'When does my iPhone warranty expire?',
          timestamp: new Date(),
        },
        {
          id: '3',
          type: 'ai',
          message: 'Your iPhone 15 Pro warranty expires on September 22, 2024 (245 days from now). Would you like me to set up a reminder?',
          timestamp: new Date(),
        },
      ],
    },
    isInteractive: true,
  },
];

// Mock statistics for homepage
export const mockStats = {
  warrantiesTracked: 10247,
  moneySaved: 2340000,
  claimsSuccess: 95,
  activeUsers: 5420,
};

// Mock testimonials
export const mockTestimonials = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Homeowner',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    content: 'WarrantyAI saved me $800 on my dishwasher repair. I had completely forgotten about the warranty!',
    rating: 5,
  },
  {
    id: '2',
    name: 'Mike Chen',
    role: 'Tech Enthusiast',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    content: 'The AI scanning is incredibly accurate. It extracted all my warranty info from a crumpled receipt.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    role: 'Small Business Owner',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    content: 'Managing warranties for all our office equipment is now effortless. The reminders are a lifesaver.',
    rating: 5,
  },
];

// Mock pricing plans
export const mockPricingPlans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'month',
    description: 'Perfect for getting started',
    features: [
      'Up to 5 warranty items',
      'Basic reminders',
      'Manual entry only',
      'Email support',
    ],
    limitations: [
      'No AI scanning',
      'No 3D visualization',
      'Limited storage',
    ],
    popular: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 9.99,
    period: 'month',
    description: 'For individuals and families',
    features: [
      'Unlimited warranty items',
      'AI receipt scanning',
      'Smart reminders',
      '3D inventory viewer',
      'Email sync',
      'Priority support',
    ],
    limitations: [],
    popular: true,
  },
  {
    id: 'business',
    name: 'Business',
    price: 29.99,
    period: 'month',
    description: 'For teams and businesses',
    features: [
      'Everything in Pro',
      'Team collaboration',
      'Advanced analytics',
      'API access',
      'Custom integrations',
      'Dedicated support',
    ],
    limitations: [],
    popular: false,
  },
];

// Export all mock data
export {
  mockWarranties,
  mockUser,
  mockScanResults,
  demoData,
  mockStats,
  mockTestimonials,
  mockPricingPlans,
};

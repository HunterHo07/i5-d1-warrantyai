import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { AppStore, UserProfile, WarrantyItem } from './types';
import { generateId } from './utils';

// Create the main app store
export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // User state
      user: null,
      isAuthenticated: false,
      
      // Warranty state
      warranties: [],
      selectedWarranty: null,
      
      // UI state
      theme: 'dark',
      sidebarOpen: false,
      loading: false,
      
      // Demo state
      demoMode: true, // Start in demo mode for MVP
      currentDemo: null,
      
      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      
      setWarranties: (warranties) => set({ warranties }),
      
      addWarranty: (warranty) => set((state) => ({
        warranties: [...state.warranties, warranty]
      })),
      
      updateWarranty: (id, updates) => set((state) => ({
        warranties: state.warranties.map(warranty =>
          warranty.id === id ? { ...warranty, ...updates, updatedAt: new Date() } : warranty
        )
      })),
      
      deleteWarranty: (id) => set((state) => ({
        warranties: state.warranties.filter(warranty => warranty.id !== id),
        selectedWarranty: state.selectedWarranty?.id === id ? null : state.selectedWarranty
      })),
      
      setTheme: (theme) => set({ theme }),
      
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      
      setLoading: (loading) => set({ loading }),
      
      setDemoMode: (enabled) => set({ demoMode: enabled }),
      
      setCurrentDemo: (demo) => set({ currentDemo: demo }),
    }),
    {
      name: 'warrantyai-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        warranties: state.warranties,
        theme: state.theme,
        demoMode: state.demoMode,
      }),
    }
  )
);

// Demo data store
interface DemoStore {
  demoWarranties: WarrantyItem[];
  demoUser: UserProfile;
  initializeDemoData: () => void;
  resetDemoData: () => void;
}

export const useDemoStore = create<DemoStore>((set, get) => ({
  demoWarranties: [],
  demoUser: {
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
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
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
  },
  
  initializeDemoData: () => {
    const demoWarranties: WarrantyItem[] = [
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
      {
        id: generateId(),
        name: 'KitchenAid Stand Mixer',
        brand: 'KitchenAid',
        model: 'KSM150PSER',
        serialNumber: 'KA-2023-MX-001',
        purchaseDate: new Date('2023-12-01'),
        warrantyExpiration: new Date('2024-12-01'),
        category: 'home',
        retailer: 'Williams Sonoma',
        price: 379,
        receiptImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
        status: 'active',
        reminders: [],
        claims: [],
        tags: ['kitchen', 'appliance'],
        notes: 'Wedding gift - keep receipt safe',
        createdAt: new Date('2023-12-01'),
        updatedAt: new Date('2023-12-01'),
      },
      {
        id: generateId(),
        name: 'Sony WH-1000XM5',
        brand: 'Sony',
        model: 'WH-1000XM5',
        serialNumber: 'SN-WH1000XM5-001',
        purchaseDate: new Date('2023-08-15'),
        warrantyExpiration: new Date('2024-08-15'),
        category: 'electronics',
        retailer: 'Sony Store',
        price: 399,
        receiptImage: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop',
        status: 'active',
        reminders: [],
        claims: [],
        tags: ['headphones', 'audio'],
        notes: 'Noise-canceling headphones',
        createdAt: new Date('2023-08-15'),
        updatedAt: new Date('2023-08-15'),
      },
      {
        id: generateId(),
        name: 'Nest Learning Thermostat',
        brand: 'Google',
        model: 'Nest 3rd Gen',
        serialNumber: 'NEST-T3007ES',
        purchaseDate: new Date('2023-04-22'),
        warrantyExpiration: new Date('2025-04-22'),
        category: 'home',
        retailer: 'Home Depot',
        price: 249,
        receiptImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
        status: 'active',
        reminders: [],
        claims: [],
        tags: ['smart-home', 'hvac'],
        notes: 'Professional installation included',
        createdAt: new Date('2023-04-22'),
        updatedAt: new Date('2023-04-22'),
      },
    ];
    
    set({ demoWarranties });
  },
  
  resetDemoData: () => {
    set({ demoWarranties: [] });
  },
}));

// Initialize demo data on store creation
useDemoStore.getState().initializeDemoData();

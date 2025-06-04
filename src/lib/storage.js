// Backend simulation using localStorage and JSON data
import warrantiesData from '@/data/warranties.json';
import productsData from '@/data/products.json';

// Storage keys
const STORAGE_KEYS = {
  USER_PROFILE: 'warrantyai_user_profile',
  USER_WARRANTIES: 'warrantyai_user_warranties',
  USER_PREFERENCES: 'warrantyai_user_preferences',
  DEMO_PROGRESS: 'warrantyai_demo_progress',
  ONBOARDING_STATE: 'warrantyai_onboarding_state'
};

// Utility functions
const isClient = typeof window !== 'undefined';

const getFromStorage = (key, defaultValue = null) => {
  if (!isClient) return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading from localStorage:`, error);
    return defaultValue;
  }
};

const setToStorage = (key, value) => {
  if (!isClient) return false;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage:`, error);
    return false;
  }
};

const removeFromStorage = (key) => {
  if (!isClient) return false;
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing from localStorage:`, error);
    return false;
  }
};

// Simulated API delay
const simulateDelay = (ms = 1000) => new Promise(resolve => setTimeout(resolve, ms));

// User Management API
export const userAPI = {
  // Get current user profile
  async getCurrentUser() {
    await simulateDelay(500);
    return getFromStorage(STORAGE_KEYS.USER_PROFILE);
  },

  // Create new user account
  async createUser(userData) {
    await simulateDelay(2000);
    const user = {
      id: `user_${Date.now()}`,
      email: userData.email,
      firstName: userData.firstName,
      lastName: userData.lastName,
      plan: userData.plan || 'free',
      createdAt: new Date().toISOString(),
      preferences: userData.preferences || {
        notifications: {
          email: true,
          sms: false,
          push: true
        },
        theme: 'dark',
        language: 'en'
      }
    };
    
    setToStorage(STORAGE_KEYS.USER_PROFILE, user);
    setToStorage(STORAGE_KEYS.USER_PREFERENCES, user.preferences);
    return user;
  },

  // Update user profile
  async updateUser(updates) {
    await simulateDelay(1000);
    const currentUser = getFromStorage(STORAGE_KEYS.USER_PROFILE);
    if (!currentUser) throw new Error('User not found');
    
    const updatedUser = { ...currentUser, ...updates, updatedAt: new Date().toISOString() };
    setToStorage(STORAGE_KEYS.USER_PROFILE, updatedUser);
    return updatedUser;
  },

  // Sign out user
  async signOut() {
    await simulateDelay(500);
    removeFromStorage(STORAGE_KEYS.USER_PROFILE);
    removeFromStorage(STORAGE_KEYS.USER_PREFERENCES);
    return true;
  }
};

// Warranty Management API
export const warrantyAPI = {
  // Get all user warranties
  async getWarranties(userId) {
    await simulateDelay(800);
    const userWarranties = getFromStorage(STORAGE_KEYS.USER_WARRANTIES, []);
    
    // If no user warranties, return sample data for demo
    if (userWarranties.length === 0) {
      return warrantiesData.slice(0, 5); // Return first 5 sample warranties
    }
    
    return userWarranties;
  },

  // Add new warranty
  async addWarranty(warrantyData) {
    await simulateDelay(1500);
    const warranties = getFromStorage(STORAGE_KEYS.USER_WARRANTIES, []);
    
    const newWarranty = {
      id: `w_${Date.now()}`,
      ...warrantyData,
      createdAt: new Date().toISOString(),
      status: this.calculateStatus(warrantyData.warrantyExpiry),
      daysRemaining: this.calculateDaysRemaining(warrantyData.warrantyExpiry)
    };
    
    warranties.push(newWarranty);
    setToStorage(STORAGE_KEYS.USER_WARRANTIES, warranties);
    return newWarranty;
  },

  // Update warranty
  async updateWarranty(warrantyId, updates) {
    await simulateDelay(1000);
    const warranties = getFromStorage(STORAGE_KEYS.USER_WARRANTIES, []);
    const index = warranties.findIndex(w => w.id === warrantyId);
    
    if (index === -1) throw new Error('Warranty not found');
    
    warranties[index] = {
      ...warranties[index],
      ...updates,
      updatedAt: new Date().toISOString(),
      status: this.calculateStatus(updates.warrantyExpiry || warranties[index].warrantyExpiry),
      daysRemaining: this.calculateDaysRemaining(updates.warrantyExpiry || warranties[index].warrantyExpiry)
    };
    
    setToStorage(STORAGE_KEYS.USER_WARRANTIES, warranties);
    return warranties[index];
  },

  // Delete warranty
  async deleteWarranty(warrantyId) {
    await simulateDelay(500);
    const warranties = getFromStorage(STORAGE_KEYS.USER_WARRANTIES, []);
    const filteredWarranties = warranties.filter(w => w.id !== warrantyId);
    setToStorage(STORAGE_KEYS.USER_WARRANTIES, filteredWarranties);
    return true;
  },

  // Upload and process receipt
  async uploadReceipt(file) {
    await simulateDelay(3000); // Simulate AI processing time
    
    // Mock AI extraction results
    const mockExtractions = [
      {
        productName: "iPhone 15 Pro",
        brand: "Apple",
        model: "A3108",
        serialNumber: "F2LW48XKPQ",
        purchaseDate: "2024-01-15",
        warrantyExpiry: "2025-01-15",
        retailer: "Apple Store",
        price: 999.00,
        category: "Electronics"
      },
      {
        productName: "Samsung 65\" QLED TV",
        brand: "Samsung",
        model: "QN65Q80C",
        serialNumber: "SN12345678",
        purchaseDate: "2023-11-20",
        warrantyExpiry: "2024-11-20",
        retailer: "Best Buy",
        price: 1299.99,
        category: "Electronics"
      },
      {
        productName: "KitchenAid Stand Mixer",
        brand: "KitchenAid",
        model: "KSM150PSER",
        serialNumber: "KA987654321",
        purchaseDate: "2023-06-10",
        warrantyExpiry: "2028-06-10",
        retailer: "Williams Sonoma",
        price: 449.99,
        category: "Home Appliances"
      }
    ];
    
    // Return random extraction result
    const randomIndex = Math.floor(Math.random() * mockExtractions.length);
    return {
      success: true,
      confidence: 0.95,
      extractedData: mockExtractions[randomIndex],
      processingTime: 2.8
    };
  },

  // Calculate warranty status
  calculateStatus(expiryDate) {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const daysRemaining = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
    
    if (daysRemaining < 0) return 'Expired';
    if (daysRemaining <= 30) return 'Expiring Soon';
    return 'Active';
  },

  // Calculate days remaining
  calculateDaysRemaining(expiryDate) {
    const today = new Date();
    const expiry = new Date(expiryDate);
    return Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
  }
};

// Product Database API
export const productAPI = {
  // Search products
  async searchProducts(query) {
    await simulateDelay(500);
    const lowerQuery = query.toLowerCase();
    return productsData.filter(product => 
      product.name.toLowerCase().includes(lowerQuery) ||
      product.brand.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery)
    );
  },

  // Get product by ID
  async getProduct(productId) {
    await simulateDelay(300);
    return productsData.find(product => product.id === productId);
  },

  // Get products by category
  async getProductsByCategory(category) {
    await simulateDelay(400);
    return productsData.filter(product => 
      product.category.toLowerCase() === category.toLowerCase()
    );
  }
};

// Analytics API
export const analyticsAPI = {
  // Get user warranty statistics
  async getWarrantyStats(userId) {
    await simulateDelay(600);
    const warranties = await warrantyAPI.getWarranties(userId);
    
    const stats = {
      total: warranties.length,
      active: warranties.filter(w => w.status === 'Active').length,
      expiringSoon: warranties.filter(w => w.status === 'Expiring Soon').length,
      expired: warranties.filter(w => w.status === 'Expired').length,
      totalValue: warranties.reduce((sum, w) => sum + (w.price || 0), 0),
      categories: {}
    };
    
    // Count by category
    warranties.forEach(warranty => {
      const category = warranty.category || 'Other';
      stats.categories[category] = (stats.categories[category] || 0) + 1;
    });
    
    return stats;
  },

  // Get claim success rate
  async getClaimStats(userId) {
    await simulateDelay(400);
    return {
      totalClaims: 12,
      successfulClaims: 10,
      successRate: 0.83,
      averageClaimValue: 245.50,
      totalSaved: 2946.00
    };
  }
};

// Demo Progress API
export const demoAPI = {
  // Get demo progress
  getDemoProgress() {
    return getFromStorage(STORAGE_KEYS.DEMO_PROGRESS, {
      currentLevel: 1,
      completedLevels: [],
      startedAt: null,
      completedAt: null
    });
  },

  // Update demo progress
  updateDemoProgress(progress) {
    const currentProgress = this.getDemoProgress();
    const updatedProgress = { ...currentProgress, ...progress };
    setToStorage(STORAGE_KEYS.DEMO_PROGRESS, updatedProgress);
    return updatedProgress;
  },

  // Reset demo progress
  resetDemoProgress() {
    removeFromStorage(STORAGE_KEYS.DEMO_PROGRESS);
    return this.getDemoProgress();
  }
};

// Onboarding API
export const onboardingAPI = {
  // Get onboarding state
  getOnboardingState() {
    return getFromStorage(STORAGE_KEYS.ONBOARDING_STATE, {
      completed: false,
      currentStep: 1,
      skippedSteps: [],
      completedAt: null
    });
  },

  // Update onboarding state
  updateOnboardingState(state) {
    const currentState = this.getOnboardingState();
    const updatedState = { ...currentState, ...state };
    setToStorage(STORAGE_KEYS.ONBOARDING_STATE, updatedState);
    return updatedState;
  },

  // Complete onboarding
  completeOnboarding() {
    const state = {
      completed: true,
      completedAt: new Date().toISOString()
    };
    return this.updateOnboardingState(state);
  }
};

// Export all APIs
export default {
  user: userAPI,
  warranty: warrantyAPI,
  product: productAPI,
  analytics: analyticsAPI,
  demo: demoAPI,
  onboarding: onboardingAPI
};

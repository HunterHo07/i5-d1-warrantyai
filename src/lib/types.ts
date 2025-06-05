// Core Types for WarrantyAI

export interface WarrantyItem {
  id: string;
  name: string;
  brand: string;
  model?: string;
  serialNumber?: string;
  purchaseDate: Date;
  warrantyExpiration: Date;
  category: 'electronics' | 'home' | 'automotive' | 'other';
  retailer: string;
  price: number;
  receiptImage?: string;
  warrantyDocument?: string;
  status: 'active' | 'expired' | 'claimed' | 'void';
  reminders: Reminder[];
  claims: Claim[];
  location?: {
    room: string;
    position: { x: number; y: number; z: number };
  };
  tags?: string[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Reminder {
  id: string;
  warrantyItemId: string;
  type: 'expiration' | 'service' | 'renewal' | 'custom';
  title: string;
  message: string;
  reminderDate: Date;
  isActive: boolean;
  isCompleted: boolean;
  createdAt: Date;
}

export interface Claim {
  id: string;
  warrantyItemId: string;
  title: string;
  description: string;
  status: 'pending' | 'approved' | 'denied' | 'completed';
  submittedDate: Date;
  resolvedDate?: Date;
  claimAmount?: number;
  documents: string[];
  notes?: string;
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  preferences: {
    notifications: boolean;
    reminderDays: number[];
    categories: string[];
    theme: 'light' | 'dark' | 'auto';
    language: string;
    timezone: string;
  };
  subscription: {
    plan: 'free' | 'pro' | 'family' | 'business';
    status: 'active' | 'cancelled' | 'expired';
    expiresAt?: Date;
    features: string[];
  };
  stats: {
    totalItems: number;
    totalValue: number;
    moneySaved: number;
    claimsSuccessful: number;
    activeWarranties: number;
    expiringThisMonth: number;
  };
  createdAt: Date;
  lastLoginAt: Date;
}

export interface DemoData {
  id: string;
  title: string;
  description: string;
  category: string;
  demoType: 'scanner' | 'dashboard' | '3d-inventory' | 'ai-chat';
  mockData: any;
  previewImage?: string;
  isInteractive: boolean;
}

export interface ReceiptScanResult {
  id: string;
  confidence: number;
  extractedData: {
    retailer?: string;
    date?: string;
    total?: number;
    items: {
      name: string;
      price: number;
      quantity: number;
      category?: string;
    }[];
    warranty?: {
      duration: string;
      type: string;
      coverage: string[];
    };
  };
  suggestedWarranties: WarrantyItem[];
  processingTime: number;
}

export interface AIResponse {
  id: string;
  message: string;
  type: 'text' | 'suggestion' | 'action' | 'error';
  timestamp: Date;
  confidence?: number;
  actions?: {
    label: string;
    action: string;
    data?: any;
  }[];
}

export interface Room3D {
  id: string;
  name: string;
  type: 'living_room' | 'bedroom' | 'kitchen' | 'bathroom' | 'garage' | 'office' | 'other';
  items: WarrantyItem[];
  layout: {
    width: number;
    height: number;
    depth: number;
  };
  camera: {
    position: { x: number; y: number; z: number };
    target: { x: number; y: number; z: number };
  };
}

export interface AnimationConfig {
  duration: number;
  delay?: number;
  ease?: string;
  repeat?: number;
  yoyo?: boolean;
  stagger?: number;
}

export interface FXPoolEffect {
  id: string;
  name: string;
  type: 'cursor' | 'background' | 'interaction' | 'transition' | 'loading';
  isActive: boolean;
  config: Record<string, any>;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: Date;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignupForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

export interface WarrantyForm {
  name: string;
  brand: string;
  model?: string;
  serialNumber?: string;
  purchaseDate: string;
  warrantyExpiration: string;
  category: string;
  retailer: string;
  price: number;
  receiptImage?: File;
  warrantyDocument?: File;
  notes?: string;
  tags?: string[];
}

// Navigation Types
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  isActive?: boolean;
  children?: NavItem[];
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
  isActive?: boolean;
}

// Theme Types
export interface ThemeConfig {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    textPrimary: string;
    textSecondary: string;
    success: string;
    warning: string;
    error: string;
    border: string;
    hover: string;
  };
  fonts: {
    sans: string;
    mono: string;
  };
  spacing: Record<string, string>;
  borderRadius: Record<string, string>;
  shadows: Record<string, string>;
}

// Event Types
export interface AppEvent {
  type: string;
  payload?: any;
  timestamp: Date;
}

export interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
  userId?: string;
  sessionId?: string;
}

// Utility Types
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

// Component Props Types
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
  id?: string;
}

export interface ButtonProps extends BaseComponentProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export interface InputProps extends BaseComponentProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
}

export interface ModalProps extends BaseComponentProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export interface CardProps extends BaseComponentProps {
  title?: string;
  description?: string;
  image?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'default' | 'glass' | 'neon';
}

// Store Types (Zustand)
export interface AppStore {
  // User state
  user: UserProfile | null;
  isAuthenticated: boolean;
  
  // Warranty state
  warranties: WarrantyItem[];
  selectedWarranty: WarrantyItem | null;
  
  // UI state
  theme: 'light' | 'dark' | 'auto';
  sidebarOpen: boolean;
  loading: boolean;
  
  // Demo state
  demoMode: boolean;
  currentDemo: string | null;
  
  // Actions
  setUser: (user: UserProfile | null) => void;
  setWarranties: (warranties: WarrantyItem[]) => void;
  addWarranty: (warranty: WarrantyItem) => void;
  updateWarranty: (id: string, updates: Partial<WarrantyItem>) => void;
  deleteWarranty: (id: string) => void;
  setTheme: (theme: 'light' | 'dark' | 'auto') => void;
  toggleSidebar: () => void;
  setLoading: (loading: boolean) => void;
  setDemoMode: (enabled: boolean) => void;
  setCurrentDemo: (demo: string | null) => void;
}

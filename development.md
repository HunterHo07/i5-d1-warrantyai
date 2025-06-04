# WarrantyAI - Development Specification

## 🛠 Technical Architecture

### Frontend Stack
- **Framework**: Next.js v14.2.29 (App Router)
- **Styling**: Tailwind CSS v3.4.1
- **Animations**: GSAP v3.12.5 with ScrollTrigger
- **3D Graphics**: Three.js v0.160.0
- **2D Demo Engine**: Phaser v3.70.0
- **State Management**: React Context + localStorage
- **Form Handling**: React Hook Form
- **Icons**: Lucide React + Custom SVGs

### Package Versions (Locked)
```json
{
  "next": "14.2.29",
  "react": "^18.2.0",
  "tailwindcss": "^3.4.1",
  "gsap": "^3.12.5",
  "three": "^0.160.0",
  "phaser": "^3.70.0"
}
```

### Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── page.js            # HomePage
│   ├── demo/              # DemoPage
│   ├── pitch/             # PitchDeckPage
│   ├── why-us/            # WhyUsPage
│   ├── landing/           # LandingPage
│   ├── roadmap/           # RoadmapPage
│   ├── signup/            # SignUpPage
│   ├── layout.js          # Root layout
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   ├── sections/         # Page sections
│   ├── effects/          # Animation components
│   └── three/            # Three.js components
├── lib/                  # Utilities
│   ├── gsap.js          # GSAP configuration
│   ├── three.js         # Three.js utilities
│   ├── storage.js       # localStorage helpers
│   └── utils.js         # General utilities
├── data/                # JSON simulation data
│   ├── warranties.json  # Sample warranty data
│   ├── products.json    # Product database
│   └── users.json       # User simulation
└── public/              # Static assets
    ├── images/          # Optimized images
    ├── models/          # 3D models
    └── favicon.ico      # Custom favicon
```

## 🎨 Design System

### Color Palette (Futuristic AI Theme)
```css
:root {
  /* Primary Colors */
  --ai-blue: #00D4FF;
  --ai-purple: #8B5CF6;
  --ai-cyan: #06FFA5;
  
  /* Dark Theme */
  --bg-primary: #0A0A0F;
  --bg-secondary: #1A1A2E;
  --bg-tertiary: #16213E;
  
  /* Text Colors */
  --text-primary: #FFFFFF;
  --text-secondary: #B4B4B8;
  --text-accent: #00D4FF;
  
  /* Gradients */
  --gradient-primary: linear-gradient(135deg, #00D4FF 0%, #8B5CF6 100%);
  --gradient-secondary: linear-gradient(135deg, #06FFA5 0%, #00D4FF 100%);
}
```

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Accent Font**: JetBrains Mono (code/tech elements)
- **Headings**: 700 weight, tracking-tight
- **Body**: 400 weight, leading-relaxed

### Component Design Principles
- **Glassmorphism**: Translucent backgrounds with blur effects
- **Neon Accents**: Glowing borders and text effects
- **Depth Layering**: Multiple z-index levels for 3D feel
- **Smooth Animations**: 60fps transitions with GSAP

## 📱 Page Specifications

### HomePage (Priority 1)
#### Hero Section
- **Layout**: Full viewport height with parallax background
- **Elements**: 
  - Animated logo with particle effects
  - Typing text effect for tagline
  - Mini warranty scanning demo (3D receipt → data extraction)
  - CTA button with hover animations
- **Effects**: Multi-layer parallax (5 layers), floating particles, AI eye tracker

#### Sections (Each with unique FX from FX-Pool)
1. **Problem/Solution** - Scroll-triggered morphing shapes
2. **3-Step Process** - Animated SVG workflow
3. **Feature Preview** - 3D product carousel
4. **Testimonials** - Ghost cursor simulation
5. **Pricing** - Tilt hover effects
6. **Trust Elements** - Matrix background effect

### DemoPage (Priority 1)
#### Interactive Demo Levels
1. **Level 1**: Receipt upload simulation with AI processing animation
2. **Level 2**: Product recognition with 3D model generation
3. **Level 3**: Warranty dashboard with real-time alerts
4. **Level 4**: Claim assistant workflow simulation
5. **Level 5**: AR inventory room visualization

#### Demo Engine Features
- **Phaser 3**: 2D receipt scanning simulation
- **Three.js**: 3D product visualization and AR preview
- **Real Data**: Simulated backend responses with realistic delays
- **Progress Tracking**: User journey through demo levels

### Other Pages (Priority 2-3)
- **PitchDeckPage**: Investor presentation with animated charts
- **WhyUsPage**: Competitive analysis with interactive comparisons
- **LandingPage**: Conversion-focused with A/B test variants
- **RoadmapPage**: Timeline with scroll-triggered reveals
- **SignUpPage**: Multi-step form with progress indicators

## 🎭 Animation & Effects System

### FX-Pool Implementation
Each page section randomly selects 1-3 effects from:

#### Background Effects
- Multi-layer parallax scrolling
- Matrix rain animation
- Floating particle systems
- Gradient mesh animations
- Neural network visualizations

#### Interactive Effects
- 3D tilt on hover
- Magnetic cursor following
- Scroll-triggered animations
- Morphing shape transitions
- Audio-responsive visuals

#### Text Effects
- Typing animation with cursor
- Glitch text transitions
- Neon glow on hover
- Character-by-character reveals
- Scramble text effects

#### UI Effects
- Glassmorphism panels
- Neon border animations
- Loading screen simulations
- Progress bar animations
- Button ripple effects

### GSAP Configuration
```javascript
// lib/gsap.js
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

gsap.registerPlugin(ScrollTrigger, TextPlugin);

export const animations = {
  fadeInUp: (element, delay = 0) => {
    gsap.fromTo(element, 
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay }
    );
  },
  parallax: (element, speed = 0.5) => {
    gsap.to(element, {
      yPercent: -50 * speed,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  }
};
```

## 💾 Backend Simulation

### Data Storage Strategy
- **localStorage**: User preferences, demo progress
- **sessionStorage**: Temporary form data
- **JSON files**: Static product/warranty database
- **Cookies**: User session simulation

### Simulated APIs
```javascript
// lib/storage.js
export const warrantyAPI = {
  async uploadReceipt(file) {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    return mockExtractedData;
  },
  
  async getWarranties(userId) {
    return JSON.parse(localStorage.getItem('warranties') || '[]');
  },
  
  async addWarranty(warranty) {
    const warranties = await this.getWarranties();
    warranties.push({ ...warranty, id: Date.now() });
    localStorage.setItem('warranties', JSON.stringify(warranties));
  }
};
```

### Sample Data Structure
```json
{
  "warranty": {
    "id": "w_001",
    "productName": "iPhone 15 Pro",
    "brand": "Apple",
    "model": "A3108",
    "serialNumber": "F2LW48XKPQ",
    "purchaseDate": "2024-01-15",
    "warrantyExpiry": "2025-01-15",
    "retailer": "Apple Store",
    "price": 999.00,
    "category": "Electronics",
    "status": "Active",
    "claimHistory": []
  }
}
```

## 🚀 Performance Optimization

### Loading Strategy
- **Code Splitting**: Dynamic imports for heavy components
- **Image Optimization**: Next.js Image component with WebP
- **3D Model Optimization**: Compressed GLTF files
- **Animation Performance**: GPU acceleration with will-change

### Bundle Size Targets
- **Initial Load**: <500KB gzipped
- **Total Bundle**: <2MB
- **3D Assets**: <5MB total
- **Images**: WebP format, multiple sizes

### SEO & Accessibility
- **Meta Tags**: Dynamic per page
- **Alt Text**: All images and 3D models
- **Keyboard Navigation**: Full accessibility
- **Screen Reader**: ARIA labels and descriptions

## 🧪 Testing Strategy

### Quality Assurance
- **Visual Testing**: Screenshot comparisons
- **Animation Testing**: Performance monitoring
- **Responsive Testing**: All device sizes
- **Browser Testing**: Chrome, Firefox, Safari, Edge

### User Testing
- **Demo Flow**: Complete user journey testing
- **Mobile UX**: Touch interactions and gestures
- **Performance**: 60fps animations on all devices
- **Accessibility**: Screen reader compatibility

---

*Development specification for production-ready WarrantyAI MVP*

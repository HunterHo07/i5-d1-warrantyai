import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, TextPlugin);
}

// Animation utilities
export const animations = {
  // Fade animations
  fadeIn: (element, options = {}) => {
    const { delay = 0, duration = 1, y = 30 } = options;
    return gsap.fromTo(element, 
      { opacity: 0, y },
      { 
        opacity: 1, 
        y: 0, 
        duration, 
        delay,
        ease: "power2.out"
      }
    );
  },

  fadeInUp: (element, options = {}) => {
    const { delay = 0, duration = 1 } = options;
    return gsap.fromTo(element, 
      { opacity: 0, y: 100 },
      { 
        opacity: 1, 
        y: 0, 
        duration, 
        delay,
        ease: "power3.out"
      }
    );
  },

  fadeInScale: (element, options = {}) => {
    const { delay = 0, duration = 0.8 } = options;
    return gsap.fromTo(element, 
      { opacity: 0, scale: 0.8 },
      { 
        opacity: 1, 
        scale: 1, 
        duration, 
        delay,
        ease: "back.out(1.7)"
      }
    );
  },

  // Parallax scrolling
  parallax: (element, options = {}) => {
    const { speed = 0.5, start = "top bottom", end = "bottom top" } = options;
    return gsap.to(element, {
      yPercent: -50 * speed,
      ease: "none",
      scrollTrigger: {
        trigger: element,
        start,
        end,
        scrub: true
      }
    });
  },

  // Text animations
  typeWriter: (element, options = {}) => {
    const { text, speed = 0.05, delay = 0 } = options;
    return gsap.to(element, {
      text: text,
      duration: text.length * speed,
      delay,
      ease: "none"
    });
  },

  scrambleText: (element, options = {}) => {
    const { finalText, duration = 2, delay = 0 } = options;
    const chars = "!<>-_\\/[]{}—=+*^?#________";
    let originalText = finalText;
    
    return gsap.to(element, {
      duration,
      delay,
      ease: "none",
      onUpdate: function() {
        let progress = this.progress();
        let scrambledText = "";
        
        for (let i = 0; i < originalText.length; i++) {
          if (progress * originalText.length > i) {
            scrambledText += originalText[i];
          } else {
            scrambledText += chars[Math.floor(Math.random() * chars.length)];
          }
        }
        element.textContent = scrambledText;
      },
      onComplete: () => {
        element.textContent = finalText;
      }
    });
  },

  // Hover animations
  hoverScale: (element, options = {}) => {
    const { scale = 1.05, duration = 0.3 } = options;
    
    element.addEventListener('mouseenter', () => {
      gsap.to(element, { scale, duration, ease: "power2.out" });
    });
    
    element.addEventListener('mouseleave', () => {
      gsap.to(element, { scale: 1, duration, ease: "power2.out" });
    });
  },

  hoverGlow: (element, options = {}) => {
    const { glowColor = "rgba(0, 212, 255, 0.5)", duration = 0.3 } = options;
    
    element.addEventListener('mouseenter', () => {
      gsap.to(element, { 
        boxShadow: `0 0 20px ${glowColor}`,
        duration, 
        ease: "power2.out" 
      });
    });
    
    element.addEventListener('mouseleave', () => {
      gsap.to(element, { 
        boxShadow: "0 0 0px rgba(0, 212, 255, 0)",
        duration, 
        ease: "power2.out" 
      });
    });
  },

  // Scroll-triggered animations
  scrollReveal: (element, options = {}) => {
    const { 
      trigger = element, 
      start = "top 80%", 
      end = "bottom 20%",
      animation = "fadeInUp",
      stagger = 0.1
    } = options;

    if (Array.isArray(element)) {
      return gsap.fromTo(element, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger,
          ease: "power3.out",
          scrollTrigger: {
            trigger: trigger[0],
            start,
            end,
            toggleActions: "play none none reverse"
          }
        }
      );
    } else {
      return gsap.fromTo(element, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger,
            start,
            end,
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  },

  // Continuous animations
  float: (element, options = {}) => {
    const { amplitude = 10, duration = 3, delay = 0 } = options;
    return gsap.to(element, {
      y: amplitude,
      duration,
      delay,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1
    });
  },

  rotate: (element, options = {}) => {
    const { rotation = 360, duration = 10, delay = 0 } = options;
    return gsap.to(element, {
      rotation,
      duration,
      delay,
      ease: "none",
      repeat: -1
    });
  },

  pulse: (element, options = {}) => {
    const { scale = 1.1, duration = 1, delay = 0 } = options;
    return gsap.to(element, {
      scale,
      duration,
      delay,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1
    });
  },

  // Timeline utilities
  createTimeline: (options = {}) => {
    return gsap.timeline(options);
  },

  // Batch animations
  batchReveal: (elements, options = {}) => {
    const { stagger = 0.1, delay = 0 } = options;
    return gsap.fromTo(elements, 
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger,
        delay,
        ease: "power2.out"
      }
    );
  }
};

// Utility functions
export const utils = {
  // Kill all animations on an element
  killAnimations: (element) => {
    gsap.killTweensOf(element);
  },

  // Refresh ScrollTrigger (useful after DOM changes)
  refreshScrollTrigger: () => {
    if (typeof window !== 'undefined') {
      ScrollTrigger.refresh();
    }
  },

  // Set default ease
  setDefaultEase: (ease = "power2.out") => {
    gsap.defaults({ ease });
  },

  // Create master timeline
  createMasterTimeline: () => {
    return gsap.timeline({ paused: true });
  }
};

// Export GSAP instance for direct use
export { gsap, ScrollTrigger, TextPlugin };

// Initialize GSAP settings
if (typeof window !== 'undefined') {
  gsap.config({
    force3D: true,
    nullTargetWarn: false
  });
  
  utils.setDefaultEase("power2.out");
}

'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export class AnimationUtils {
  static fadeInUp(element: string | Element, options: any = {}) {
    const defaults = {
      duration: 0.8,
      y: 50,
      opacity: 0,
      ease: 'power2.out',
      delay: 0,
    };
    
    const config = { ...defaults, ...options };
    
    return gsap.fromTo(element, 
      { y: config.y, opacity: config.opacity },
      { 
        y: 0, 
        opacity: 1, 
        duration: config.duration, 
        ease: config.ease,
        delay: config.delay 
      }
    );
  }

  static fadeInLeft(element: string | Element, options: any = {}) {
    const defaults = {
      duration: 0.8,
      x: -50,
      opacity: 0,
      ease: 'power2.out',
      delay: 0,
    };
    
    const config = { ...defaults, ...options };
    
    return gsap.fromTo(element, 
      { x: config.x, opacity: config.opacity },
      { 
        x: 0, 
        opacity: 1, 
        duration: config.duration, 
        ease: config.ease,
        delay: config.delay 
      }
    );
  }

  static fadeInRight(element: string | Element, options: any = {}) {
    const defaults = {
      duration: 0.8,
      x: 50,
      opacity: 0,
      ease: 'power2.out',
      delay: 0,
    };
    
    const config = { ...defaults, ...options };
    
    return gsap.fromTo(element, 
      { x: config.x, opacity: config.opacity },
      { 
        x: 0, 
        opacity: 1, 
        duration: config.duration, 
        ease: config.ease,
        delay: config.delay 
      }
    );
  }

  static scaleIn(element: string | Element, options: any = {}) {
    const defaults = {
      duration: 0.6,
      scale: 0,
      opacity: 0,
      ease: 'back.out(1.7)',
      delay: 0,
    };
    
    const config = { ...defaults, ...options };
    
    return gsap.fromTo(element, 
      { scale: config.scale, opacity: config.opacity },
      { 
        scale: 1, 
        opacity: 1, 
        duration: config.duration, 
        ease: config.ease,
        delay: config.delay 
      }
    );
  }

  static float(element: string | Element, options: any = {}) {
    const defaults = {
      duration: 3,
      y: -20,
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
    };
    
    const config = { ...defaults, ...options };
    
    return gsap.to(element, config);
  }

  static rotate(element: string | Element, options: any = {}) {
    const defaults = {
      duration: 10,
      rotation: 360,
      ease: 'none',
      repeat: -1,
    };
    
    const config = { ...defaults, ...options };
    
    return gsap.to(element, config);
  }

  static pulse(element: string | Element, options: any = {}) {
    const defaults = {
      duration: 1.5,
      scale: 1.05,
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
    };
    
    const config = { ...defaults, ...options };
    
    return gsap.to(element, config);
  }

  static glow(element: string | Element, options: any = {}) {
    const defaults = {
      duration: 2,
      boxShadow: '0 0 30px rgba(14, 165, 233, 0.8)',
      ease: 'power1.inOut',
      repeat: -1,
      yoyo: true,
    };
    
    const config = { ...defaults, ...options };
    
    return gsap.to(element, config);
  }

  static parallax(element: string | Element, options: any = {}) {
    const defaults = {
      yPercent: -50,
      ease: 'none',
      scrollTrigger: {
        trigger: element,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    };
    
    const config = { ...defaults, ...options };
    
    return gsap.to(element, config);
  }

  static scrollReveal(element: string | Element, options: any = {}) {
    const defaults = {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
    };
    
    const config = { ...defaults, ...options };
    
    return gsap.fromTo(element, 
      { y: config.y, opacity: config.opacity },
      {
        y: 0,
        opacity: 1,
        duration: config.duration,
        ease: config.ease,
        scrollTrigger: config.scrollTrigger,
      }
    );
  }

  static typewriter(element: string | Element, text: string, options: any = {}) {
    const defaults = {
      duration: 0.05,
      ease: 'none',
    };
    
    const config = { ...defaults, ...options };
    const el = typeof element === 'string' ? document.querySelector(element) : element;
    
    if (!el) return;
    
    const tl = gsap.timeline();
    
    // Clear the element
    el.textContent = '';
    
    // Add each character
    for (let i = 0; i <= text.length; i++) {
      tl.to(el, {
        duration: config.duration,
        ease: config.ease,
        onComplete: () => {
          el.textContent = text.slice(0, i);
        },
      });
    }
    
    return tl;
  }

  static matrixRain(container: string | Element, options: any = {}) {
    const defaults = {
      characters: '01',
      fontSize: 14,
      color: '#0ea5e9',
      speed: 0.1,
      density: 0.8,
    };
    
    const config = { ...defaults, ...options };
    const el = typeof container === 'string' ? document.querySelector(container) : container;
    
    if (!el) return;
    
    const chars = config.characters.split('');
    const columns = Math.floor(el.clientWidth / config.fontSize);
    const drops: number[] = [];
    
    // Initialize drops
    for (let i = 0; i < columns; i++) {
      drops[i] = 1;
    }
    
    const draw = () => {
      // Clear previous content
      el.innerHTML = '';
      
      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const span = document.createElement('span');
        span.textContent = char;
        span.style.position = 'absolute';
        span.style.left = i * config.fontSize + 'px';
        span.style.top = drops[i] * config.fontSize + 'px';
        span.style.color = config.color;
        span.style.fontSize = config.fontSize + 'px';
        span.style.fontFamily = 'monospace';
        span.className = 'matrix-char';
        
        el.appendChild(span);
        
        // Reset drop randomly
        if (drops[i] * config.fontSize > el.clientHeight && Math.random() > config.density) {
          drops[i] = 0;
        }
        
        drops[i]++;
      }
    };
    
    const interval = setInterval(draw, config.speed * 1000);
    
    return () => clearInterval(interval);
  }

  static createTimeline(options: any = {}) {
    return gsap.timeline(options);
  }

  static killAll() {
    gsap.killTweensOf('*');
    ScrollTrigger.killAll();
  }

  static refresh() {
    ScrollTrigger.refresh();
  }
}

export default AnimationUtils;

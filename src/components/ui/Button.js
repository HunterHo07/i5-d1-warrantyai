'use client';

import { useEffect, useRef } from 'react';
import { animations } from '@/lib/gsap';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick,
  disabled = false,
  icon,
  ...props 
}) => {
  const buttonRef = useRef(null);

  useEffect(() => {
    if (buttonRef.current && !disabled) {
      animations.hoverScale(buttonRef.current, { scale: 1.05, duration: 0.2 });
      animations.hoverGlow(buttonRef.current, { 
        glowColor: variant === 'primary' ? 'rgba(0, 212, 255, 0.5)' : 'rgba(139, 92, 246, 0.3)',
        duration: 0.2 
      });
    }
  }, [disabled, variant]);

  const baseClasses = `
    relative inline-flex items-center justify-center font-semibold rounded-lg
    transition-all duration-300 ease-out cursor-pointer
    focus:outline-none focus:ring-2 focus:ring-ai-blue focus:ring-offset-2 focus:ring-offset-bg-primary
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    overflow-hidden group
  `;

  const variants = {
    primary: `
      bg-gradient-to-r from-ai-blue to-ai-purple text-white
      hover:from-ai-cyan hover:to-ai-blue
      shadow-glow-blue hover:shadow-glow-lg
      before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:to-transparent 
      before:translate-x-[-100%] before:transition-transform before:duration-500
      hover:before:translate-x-[100%]
    `,
    secondary: `
      border-2 border-ai-blue text-ai-blue bg-transparent
      hover:bg-ai-blue hover:text-bg-primary hover:border-ai-cyan
      shadow-none hover:shadow-glow-blue
    `,
    outline: `
      border border-text-secondary text-text-secondary bg-transparent
      hover:border-ai-blue hover:text-ai-blue hover:bg-ai-blue/10
    `,
    ghost: `
      text-text-primary bg-transparent
      hover:bg-white/10 hover:text-ai-blue
    `,
    danger: `
      bg-gradient-to-r from-red-500 to-red-600 text-white
      hover:from-red-600 hover:to-red-700
      shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_30px_rgba(239,68,68,0.5)]
    `
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-7 h-7'
  };

  return (
    <button
      ref={buttonRef}
      className={`
        ${baseClasses}
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {/* Ripple effect */}
      <span className="absolute inset-0 overflow-hidden rounded-lg">
        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1s_ease-out] pointer-events-none"></span>
      </span>
      
      {/* Content */}
      <span className="relative flex items-center gap-2">
        {icon && (
          <span className={`${iconSizes[size]} flex-shrink-0`}>
            {icon}
          </span>
        )}
        {children}
      </span>
    </button>
  );
};

// Icon Button variant
export const IconButton = ({ 
  children, 
  size = 'md', 
  variant = 'ghost',
  className = '',
  ...props 
}) => {
  const iconButtonRef = useRef(null);

  useEffect(() => {
    if (iconButtonRef.current) {
      animations.hoverScale(iconButtonRef.current, { scale: 1.1, duration: 0.2 });
    }
  }, []);

  const iconSizes = {
    sm: 'w-8 h-8 p-1',
    md: 'w-10 h-10 p-2',
    lg: 'w-12 h-12 p-3',
    xl: 'w-14 h-14 p-3'
  };

  return (
    <button
      ref={iconButtonRef}
      className={`
        relative inline-flex items-center justify-center rounded-lg
        transition-all duration-300 ease-out cursor-pointer
        focus:outline-none focus:ring-2 focus:ring-ai-blue focus:ring-offset-2 focus:ring-offset-bg-primary
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variant === 'ghost' ? 'text-text-secondary hover:text-ai-blue hover:bg-white/10' : ''}
        ${variant === 'primary' ? 'bg-ai-blue text-white hover:bg-ai-cyan' : ''}
        ${iconSizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

// Floating Action Button
export const FloatingButton = ({ 
  children, 
  className = '',
  position = 'bottom-right',
  ...props 
}) => {
  const fabRef = useRef(null);

  useEffect(() => {
    if (fabRef.current) {
      animations.float(fabRef.current, { amplitude: 5, duration: 3 });
      animations.hoverScale(fabRef.current, { scale: 1.1, duration: 0.2 });
    }
  }, []);

  const positions = {
    'bottom-right': 'fixed bottom-6 right-6',
    'bottom-left': 'fixed bottom-6 left-6',
    'top-right': 'fixed top-6 right-6',
    'top-left': 'fixed top-6 left-6'
  };

  return (
    <button
      ref={fabRef}
      className={`
        ${positions[position]}
        w-14 h-14 rounded-full bg-gradient-to-r from-ai-blue to-ai-purple
        text-white shadow-glow-blue hover:shadow-glow-lg
        flex items-center justify-center
        transition-all duration-300 ease-out cursor-pointer
        focus:outline-none focus:ring-2 focus:ring-ai-blue focus:ring-offset-2 focus:ring-offset-bg-primary
        z-50
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

'use client';

import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'cyber';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  glow?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  glow = false,
  className,
  children,
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:scale-105 hover:shadow-lg hover:shadow-primary-500/25',
    secondary: 'bg-transparent border-2 border-primary-500 text-primary-400 hover:bg-primary-500 hover:text-white hover:scale-105',
    ghost: 'bg-transparent text-primary-400 hover:bg-primary-500/10 hover:text-primary-300',
    cyber: 'bg-gradient-to-r from-cyber-500 to-cyber-400 text-neural-900 hover:scale-105 hover:shadow-lg hover:shadow-cyber-500/25',
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl',
  };
  
  const glowClasses = glow ? 'glow-primary' : '';
  
  return (
    <button
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        glowClasses,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

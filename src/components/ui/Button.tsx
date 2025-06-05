'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { ButtonProps } from '@/lib/types';

const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  ...props
}) => {
  const baseClasses = [
    'inline-flex items-center justify-center',
    'font-medium transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'relative overflow-hidden',
  ];

  const variantClasses = {
    primary: [
      'bg-gradient-to-r from-primary to-secondary',
      'text-white border border-transparent',
      'hover:shadow-glow hover:scale-105',
      'focus:ring-primary/50',
      'active:scale-95',
    ],
    secondary: [
      'bg-surface border border-border',
      'text-text-primary',
      'hover:bg-hover hover:border-primary/50',
      'focus:ring-primary/50',
    ],
    ghost: [
      'bg-transparent border border-transparent',
      'text-text-primary',
      'hover:bg-surface hover:text-primary',
      'focus:ring-primary/50',
    ],
    outline: [
      'bg-transparent border border-primary',
      'text-primary',
      'hover:bg-primary hover:text-background',
      'focus:ring-primary/50',
    ],
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm rounded-md',
    md: 'px-4 py-2 text-base rounded-lg',
    lg: 'px-6 py-3 text-lg rounded-xl',
  };

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <span className={loading ? 'opacity-0' : 'opacity-100'}>
        {children}
      </span>
    </button>
  );
};

export default Button;

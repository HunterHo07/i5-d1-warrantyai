'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { CardProps } from '@/lib/types';

const Card: React.FC<CardProps> = ({
  children,
  className,
  title,
  description,
  image,
  href,
  onClick,
  variant = 'default',
  ...props
}) => {
  const baseClasses = [
    'rounded-xl transition-all duration-300',
    'border border-border',
    'overflow-hidden',
  ];

  const variantClasses = {
    default: [
      'bg-surface',
      'hover:bg-hover hover:border-primary/30',
      'hover:shadow-lg hover:shadow-primary/10',
    ],
    glass: [
      'glass',
      'hover:bg-surface/60',
      'hover:shadow-glow',
    ],
    neon: [
      'bg-surface',
      'neon-border',
      'hover:shadow-glow-lg',
      'animate-pulse-slow',
    ],
  };

  const interactiveClasses = (href || onClick) ? [
    'cursor-pointer',
    'hover:scale-105',
    'active:scale-95',
  ] : [];

  const classes = cn(
    baseClasses,
    variantClasses[variant],
    interactiveClasses,
    className
  );

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (href) {
      window.location.href = href;
    }
  };

  const CardContent = () => (
    <div className={classes} onClick={handleClick} {...props}>
      {image && (
        <div className="aspect-video w-full overflow-hidden">
          <img
            src={image}
            alt={title || 'Card image'}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          />
        </div>
      )}
      
      <div className="p-6">
        {title && (
          <h3 className="text-xl font-semibold text-text-primary mb-2 gradient-text">
            {title}
          </h3>
        )}
        
        {description && (
          <p className="text-text-secondary mb-4 leading-relaxed">
            {description}
          </p>
        )}
        
        {children}
      </div>
    </div>
  );

  if (href && !onClick) {
    return (
      <a href={href} className="block">
        <CardContent />
      </a>
    );
  }

  return <CardContent />;
};

export default Card;

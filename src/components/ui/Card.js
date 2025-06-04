'use client';

import { useEffect, useRef } from 'react';
import { animations } from '@/lib/gsap';

const Card = ({ 
  children, 
  variant = 'glass', 
  className = '', 
  hover = true,
  glow = false,
  tilt = false,
  ...props 
}) => {
  const cardRef = useRef(null);

  useEffect(() => {
    if (cardRef.current) {
      if (hover) {
        animations.hoverScale(cardRef.current, { scale: 1.02, duration: 0.3 });
      }
      
      if (glow) {
        animations.hoverGlow(cardRef.current, { 
          glowColor: 'rgba(0, 212, 255, 0.3)',
          duration: 0.3 
        });
      }

      if (tilt) {
        const card = cardRef.current;
        
        const handleMouseMove = (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          
          const rotateX = (y - centerY) / 10;
          const rotateY = (centerX - x) / 10;
          
          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        };
        
        const handleMouseLeave = () => {
          card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        };
        
        card.addEventListener('mousemove', handleMouseMove);
        card.addEventListener('mouseleave', handleMouseLeave);
        
        return () => {
          card.removeEventListener('mousemove', handleMouseMove);
          card.removeEventListener('mouseleave', handleMouseLeave);
        };
      }
    }
  }, [hover, glow, tilt]);

  const baseClasses = `
    relative rounded-xl transition-all duration-300 ease-out
    transform-gpu will-change-transform
  `;

  const variants = {
    glass: `
      backdrop-blur-md bg-white/5 border border-white/10
      shadow-lg hover:shadow-xl
    `,
    solid: `
      bg-bg-secondary border border-bg-tertiary
      shadow-lg hover:shadow-xl
    `,
    gradient: `
      bg-gradient-to-br from-bg-secondary to-bg-tertiary
      border border-white/10 shadow-lg hover:shadow-xl
    `,
    neon: `
      bg-bg-secondary/50 border border-ai-blue/50
      shadow-[0_0_20px_rgba(0,212,255,0.1)] hover:shadow-[0_0_30px_rgba(0,212,255,0.2)]
      backdrop-blur-sm
    `,
    minimal: `
      bg-transparent border border-text-muted/20
      hover:border-ai-blue/50 hover:bg-white/5
    `
  };

  return (
    <div
      ref={cardRef}
      className={`
        ${baseClasses}
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {/* Animated border effect for neon variant */}
      {variant === 'neon' && (
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-ai-blue via-ai-purple to-ai-cyan opacity-0 hover:opacity-20 transition-opacity duration-300 -z-10 blur-sm"></div>
      )}
      
      {children}
    </div>
  );
};

// Feature Card with icon
export const FeatureCard = ({ 
  icon, 
  title, 
  description, 
  className = '',
  ...props 
}) => {
  return (
    <Card variant="glass" hover glow className={`p-6 ${className}`} {...props}>
      <div className="flex flex-col items-center text-center space-y-4">
        {icon && (
          <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-gradient-to-r from-ai-blue to-ai-purple text-white">
            {icon}
          </div>
        )}
        {title && (
          <h3 className="text-xl font-semibold text-text-primary">{title}</h3>
        )}
        {description && (
          <p className="text-text-secondary leading-relaxed">{description}</p>
        )}
      </div>
    </Card>
  );
};

// Product Card
export const ProductCard = ({ 
  image, 
  title, 
  description, 
  price, 
  badge,
  className = '',
  ...props 
}) => {
  return (
    <Card variant="glass" hover tilt className={`overflow-hidden ${className}`} {...props}>
      {image && (
        <div className="relative h-48 overflow-hidden">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          />
          {badge && (
            <div className="absolute top-3 right-3 px-2 py-1 bg-ai-blue text-white text-xs font-semibold rounded-full">
              {badge}
            </div>
          )}
        </div>
      )}
      
      <div className="p-6">
        {title && (
          <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
        )}
        {description && (
          <p className="text-text-secondary text-sm mb-4 line-clamp-3">{description}</p>
        )}
        {price && (
          <div className="flex items-center justify-between">
            <span className="text-xl font-bold text-ai-blue">{price}</span>
          </div>
        )}
      </div>
    </Card>
  );
};

// Testimonial Card
export const TestimonialCard = ({ 
  quote, 
  author, 
  role, 
  avatar,
  rating,
  className = '',
  ...props 
}) => {
  return (
    <Card variant="glass" className={`p-6 ${className}`} {...props}>
      {rating && (
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-600'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      )}
      
      {quote && (
        <blockquote className="text-text-primary italic mb-4">
          "{quote}"
        </blockquote>
      )}
      
      <div className="flex items-center">
        {avatar && (
          <img 
            src={avatar} 
            alt={author} 
            className="w-10 h-10 rounded-full mr-3"
          />
        )}
        <div>
          {author && (
            <div className="font-semibold text-text-primary">{author}</div>
          )}
          {role && (
            <div className="text-sm text-text-secondary">{role}</div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default Card;

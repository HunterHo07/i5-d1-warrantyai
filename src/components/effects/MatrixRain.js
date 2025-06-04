'use client';

import { useEffect, useRef } from 'react';

const MatrixRain = ({ 
  color = '#00D4FF', 
  fontSize = 14, 
  speed = 50,
  density = 0.8,
  className = '' 
}) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.offsetWidth;
    let height = canvas.offsetHeight;

    // Set canvas size
    const setCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * window.devicePixelRatio;
      canvas.height = height * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
    };

    setCanvasSize();

    // Matrix characters
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*&^%+-/~{[|`]}";
    const charArray = chars.split("");

    const columns = Math.floor(width / fontSize);
    const drops = [];

    // Initialize drops
    for (let x = 0; x < columns; x++) {
      drops[x] = Math.random() * height;
    }

    let lastTime = 0;

    // Animation loop
    const animate = (currentTime) => {
      if (currentTime - lastTime > speed) {
        // Create trailing effect
        ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = color;
        ctx.font = fontSize + 'px monospace';

        // Draw characters
        for (let i = 0; i < drops.length; i++) {
          const text = charArray[Math.floor(Math.random() * charArray.length)];
          ctx.fillText(text, i * fontSize, drops[i] * fontSize);

          // Reset drop randomly
          if (drops[i] * fontSize > height && Math.random() > density) {
            drops[i] = 0;
          }

          drops[i]++;
        }

        lastTime = currentTime;
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate(0);

    // Handle resize
    const handleResize = () => {
      setCanvasSize();
      // Recalculate columns
      const newColumns = Math.floor(width / fontSize);
      if (newColumns !== columns) {
        drops.length = newColumns;
        for (let x = columns; x < newColumns; x++) {
          drops[x] = Math.random() * height;
        }
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [color, fontSize, speed, density]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ zIndex: 1 }}
    />
  );
};

export default MatrixRain;

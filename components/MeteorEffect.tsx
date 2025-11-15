'use client';

import React, { useEffect, useRef } from 'react';

interface MeteorEffectProps {
  className?: string;
  meteorColor?: string;
  meteorCount?: number;
  speed?: number;
}

export function MeteorEffect({
  className = '',
  meteorColor = '#ffffff',
  meteorCount = 50,
  speed = 1,
}: MeteorEffectProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    interface Meteor {
      x: number;
      y: number;
      length: number;
      speed: number;
      opacity: number;
      angle: number;
    }

    const meteors: Meteor[] = [];
    const meteorLength = 100;
    const meteorSpeed = speed * 2;

    // Initialize meteors
    for (let i = 0; i < meteorCount; i++) {
      meteors.push({
        x: Math.random() * canvas.width * 2 - canvas.width,
        y: Math.random() * canvas.height * 2 - canvas.height,
        length: Math.random() * meteorLength + 50,
        speed: Math.random() * meteorSpeed + meteorSpeed,
        opacity: Math.random() * 0.5 + 0.2,
        angle: Math.atan2(1, 1), // 45 degrees (top-left to bottom-right)
      });
    }

    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      meteors.forEach((meteor) => {
        // Update position
        meteor.x += Math.cos(meteor.angle) * meteor.speed;
        meteor.y += Math.sin(meteor.angle) * meteor.speed;

        // Reset if out of bounds
        if (
          meteor.x < -meteor.length ||
          meteor.y < -meteor.length ||
          meteor.x > canvas.width + meteor.length ||
          meteor.y > canvas.height + meteor.length
        ) {
          meteor.x = Math.random() * canvas.width * 2 - canvas.width;
          meteor.y = Math.random() * canvas.height * 2 - canvas.height;
          meteor.opacity = Math.random() * 0.5 + 0.2;
        }

        // Draw meteor streak
        const gradient = ctx.createLinearGradient(
          meteor.x,
          meteor.y,
          meteor.x - Math.cos(meteor.angle) * meteor.length,
          meteor.y - Math.sin(meteor.angle) * meteor.length
        );

        gradient.addColorStop(0, `rgba(255, 255, 255, ${meteor.opacity})`);
        gradient.addColorStop(0.5, `rgba(255, 255, 255, ${meteor.opacity * 0.5})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';

        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(
          meteor.x - Math.cos(meteor.angle) * meteor.length,
          meteor.y - Math.sin(meteor.angle) * meteor.length
        );
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', updateCanvasSize);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [meteorColor, meteorCount, speed]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ zIndex: 0 }}
    />
  );
}


'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface DottedGlowProps {
  className?: string;
  dotColor?: string;
  glowColor?: string;
  dotSize?: number;
  spacing?: number;
}

export function DottedGlow({
  className = '',
  dotColor = '#ffffff',
  glowColor = '#00ff88',
  dotSize = 2,
  spacing = 20,
}: DottedGlowProps) {
  const dots = [];
  const rows = Math.ceil(1000 / spacing);
  const cols = Math.ceil(1000 / spacing);

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      dots.push({
        id: `${i}-${j}`,
        x: j * spacing,
        y: i * spacing,
        delay: (i + j) * 0.01,
      });
    }
  }

  const filterId = useMemo(() => `glow-${Math.random().toString(36).substr(2, 9)}`, []);

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <defs>
          <filter id={filterId}>
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {dots.map((dot) => (
          <motion.circle
            key={dot.id}
            cx={dot.x}
            cy={dot.y}
            r={dotSize}
            fill={dotColor}
            filter={`url(#${filterId})`}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: dot.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </svg>
    </div>
  );
}


'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface BackgroundLinesProps {
  className?: string;
  lineColor?: string;
  lineCount?: number;
}

export function BackgroundLines({
  className = '',
  lineColor = '#00ff88',
  lineCount = 30,
}: BackgroundLinesProps) {
  const lines = useMemo(() => {
    return Array.from({ length: lineCount }, (_, i) => {
      const startX = Math.random() * 100;
      const startY = Math.random() * 100;
      const length = Math.random() * 15 + 10;
      const angle = Math.random() * Math.PI * 2;
      const endX = startX + Math.cos(angle) * length;
      const endY = startY + Math.sin(angle) * length;

      return {
        id: i,
        x1: startX,
        y1: startY,
        x2: endX,
        y2: endY,
        delay: i * 0.05,
      };
    });
  }, [lineCount]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        {lines.map((line) => (
          <motion.line
            key={line.id}
            x1={`${line.x1}%`}
            y1={`${line.y1}%`}
            x2={`${line.x2}%`}
            y2={`${line.y2}%`}
            stroke={lineColor}
            strokeWidth="1.5"
            strokeOpacity="0.3"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{
              pathLength: [0, 1, 0],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: line.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </svg>
    </div>
  );
}

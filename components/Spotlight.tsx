'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function Spotlight({
  className,
  fill,
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <motion.div
      className={`pointer-events-none absolute z-0 h-[169%] w-[138%] lg:w-[84%] opacity-0 ${className}`}
      style={{
        background: `radial-gradient(ellipse at center, transparent 20%, ${fill || 'rgba(0, 255, 136, 0.1)'})`,
      }}
      animate={{
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}


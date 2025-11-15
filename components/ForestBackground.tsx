'use client';

import { motion } from 'framer-motion';

export default function ForestBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Floating Leaves */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`leaf-${i}`}
          className="absolute"
          initial={{
            x: Math.random() * 100 + '%',
            y: Math.random() * 100 + '%',
            rotate: Math.random() * 360,
          }}
          animate={{
            y: [null, Math.random() * 100 + '%'],
            x: [null, Math.random() * 100 + '%'],
            rotate: [null, Math.random() * 360],
          }}
          transition={{
            duration: Math.random() * 10 + 15,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'linear',
          }}
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            className="opacity-20"
          >
            <path
              d="M12 2C8 2 5 5 5 9c0 2 1 4 2 5.5C7 15 6 16 6 18c0 2 2 4 4 4h4c2 0 4-2 4-4 0-2-1-3-1-3.5 1-1.5 2-3.5 2-5.5 0-4-3-7-7-7z"
              fill="#16a34a"
            />
          </svg>
        </motion.div>
      ))}

      {/* Tree Silhouettes */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 opacity-10">
        <svg viewBox="0 0 1200 400" className="w-full h-full">
          {/* Tree 1 */}
          <path
            d="M100 400 L100 250 Q100 200 150 200 Q200 200 200 150 Q200 100 250 100 Q300 100 300 50 Q300 0 350 0 Q400 0 400 50 Q400 100 450 100 Q500 100 500 150 Q500 200 550 200 Q600 200 600 250 L600 400 Z"
            fill="#15803d"
          />
          {/* Tree 2 */}
          <path
            d="M800 400 L800 280 Q800 230 850 230 Q900 230 900 180 Q900 130 950 130 Q1000 130 1000 80 Q1000 30 1050 30 Q1100 30 1100 80 Q1100 130 1150 130 Q1200 130 1200 180 Q1200 230 1250 230 Q1300 230 1300 280 L1300 400 Z"
            fill="#15803d"
            transform="translate(-200, 0)"
          />
        </svg>
      </div>

      {/* Small decorative trees */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`tree-${i}`}
          className="absolute bottom-0"
          style={{
            left: `${20 + i * 15}%`,
            width: '80px',
            height: '120px',
          }}
          initial={{ opacity: 0.05 }}
          animate={{ opacity: [0.05, 0.1, 0.05] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        >
          <svg viewBox="0 0 100 150" className="w-full h-full">
            <path
              d="M50 150 L50 100 Q50 80 60 80 Q70 80 70 60 Q70 40 80 40 Q90 40 90 20 Q90 0 100 0 Q110 0 110 20 Q110 40 120 40 Q130 40 130 60 Q130 80 140 80 Q150 80 150 100 L150 150 Z"
              fill="#22c55e"
              transform="translate(-25, 0)"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}


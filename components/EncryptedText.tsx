'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface EncryptedTextProps {
  text: string;
  className?: string;
  revealSpeed?: number;
  characters?: string;
}

const defaultCharacters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';

export function EncryptedText({
  text,
  className = '',
  revealSpeed = 50,
  characters = defaultCharacters,
}: EncryptedTextProps) {
  const [displayText, setDisplayText] = useState<string>('');
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (!text) return;

    setIsRevealed(false);
    setDisplayText('');

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        const randomChars = Array.from({ length: text.length - currentIndex }, () =>
          characters[Math.floor(Math.random() * characters.length)]
        ).join('');

        setDisplayText(text.slice(0, currentIndex) + randomChars);
        currentIndex++;
      } else {
        setDisplayText(text);
        setIsRevealed(true);
        clearInterval(interval);
      }
    }, revealSpeed);

    return () => clearInterval(interval);
  }, [text, revealSpeed, characters]);

  return (
    <motion.span
      className={className}
      animate={{
        opacity: isRevealed ? 1 : 0.8,
      }}
      transition={{ duration: 0.3 }}
    >
      {displayText || text}
    </motion.span>
  );
}


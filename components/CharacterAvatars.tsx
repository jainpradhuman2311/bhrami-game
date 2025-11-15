'use client';

import React from 'react';

interface CharacterAvatarProps {
  className?: string;
  emotion?: 'happy' | 'excited' | 'thinking' | 'surprised' | 'neutral';
}

export function FemaleScientist({ className = '', emotion = 'neutral' }: CharacterAvatarProps) {
  const getEmotionStyle = () => {
    switch (emotion) {
      case 'excited':
        return { filter: 'brightness(1.1) saturate(1.2)', transform: 'scale(1.05)' };
      case 'thinking':
        return { filter: 'brightness(0.95) saturate(0.9)', transform: 'scale(0.98)' };
      case 'surprised':
        return { filter: 'brightness(1.15)', transform: 'scale(1.08)' };
      case 'happy':
        return { filter: 'brightness(1.05) saturate(1.1)', transform: 'scale(1.02)' };
      default:
        return { filter: 'brightness(1)', transform: 'scale(1)' };
    }
  };

  return (
    <div className={`relative ${className}`} style={getEmotionStyle()}>
      <img
        src="/svg/girl.svg"
        alt="Female Scientist"
        className="w-full h-full object-contain"
        style={{ transition: 'all 0.3s ease' }}
      />
    </div>
  );
}

export function MaleProfessional({ className = '', emotion = 'neutral' }: CharacterAvatarProps) {
  const getEmotionStyle = () => {
    switch (emotion) {
      case 'excited':
        return { filter: 'brightness(1.1) saturate(1.2)', transform: 'scale(1.05)' };
      case 'thinking':
        return { filter: 'brightness(0.95) saturate(0.9)', transform: 'scale(0.98)' };
      case 'surprised':
        return { filter: 'brightness(1.15)', transform: 'scale(1.08)' };
      case 'happy':
        return { filter: 'brightness(1.05) saturate(1.1)', transform: 'scale(1.02)' };
      default:
        return { filter: 'brightness(1)', transform: 'scale(1)' };
    }
  };

  return (
    <div className={`relative ${className}`} style={getEmotionStyle()}>
      <img
        src="/svg/boy.svg"
        alt="Male Professional"
        className="w-full h-full object-contain"
        style={{ transition: 'all 0.3s ease' }}
      />
    </div>
  );
}

export function MaleProfessor({ className = '', emotion = 'neutral' }: CharacterAvatarProps) {
  const getEmotionStyle = () => {
    switch (emotion) {
      case 'excited':
        return { filter: 'brightness(1.1) saturate(1.2)', transform: 'scale(1.05)' };
      case 'thinking':
        return { filter: 'brightness(0.95) saturate(0.9)', transform: 'scale(0.98)' };
      case 'surprised':
        return { filter: 'brightness(1.15)', transform: 'scale(1.08)' };
      case 'happy':
        return { filter: 'brightness(1.05) saturate(1.1)', transform: 'scale(1.02)' };
      default:
        return { filter: 'brightness(0.9) saturate(0.8)', transform: 'scale(1)' };
    }
  };

  return (
    <div className={`relative ${className}`} style={getEmotionStyle()}>
      <img
        src="/svg/boy.svg"
        alt="Male Professor"
        className="w-full h-full object-contain"
        style={{ transition: 'all 0.3s ease' }}
      />
    </div>
  );
}

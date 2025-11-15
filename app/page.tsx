'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Scroll, BookOpen, Puzzle, Sparkles, Star, BookMarked } from 'lucide-react';
import { useState } from 'react';
import { CardSpotlight } from '@/components/CardSpotlight';
import { Spotlight } from '@/components/Spotlight';
import { BackgroundLines } from '@/components/BackgroundLines';
import { LampContainer } from '@/components/Lamp';
import { MeteorEffect } from '@/components/MeteorEffect';

export default function Home() {
  const [hoveredGame, setHoveredGame] = useState<number | null>(null);

  const games = [
    {
      id: 1,
      title: 'प्राचीन शिलालेख डिकोडर',
      description: 'प्राचीन ब्राह्मी शिलालेखों को डिकोड करें और उनके अर्थ खोजें',
      icon: Scroll,
      link: '/inscription-decoder',
      gradient: 'from-accent to-accent-cyan',
    },
    {
      id: 2,
      title: 'ब्राह्मी क्विज़ एडवेंचर',
      description: 'ब्राह्मी लिपि के बारे में अपने ज्ञान का परीक्षण करें',
      icon: BookOpen,
      link: '/quiz-adventure',
      gradient: 'from-accent-purple to-accent-blue',
    },
    {
      id: 3,
      title: 'ब्राह्मी शब्द निर्माता',
      description: 'ब्राह्मी अक्षरों का उपयोग करके शब्द बनाएं',
      icon: Puzzle,
      link: '/word-builder',
      gradient: 'from-accent-cyan to-accent',
    },
    {
      id: 4,
      title: 'ब्राह्मी कहानी साहस',
      description: 'एक इंटरैक्टिव कहानी के माध्यम से ब्राह्मी लिपि सीखें',
      icon: BookMarked,
      link: '/story-adventure',
      gradient: 'from-accent-blue to-accent-purple',
    },
  ];

  return (
    <div className="min-h-screen bg-dark relative overflow-hidden">
      {/* Background Lines Effect */}
      <BackgroundLines lineColor="#00ff88" lineCount={40} />
      
      {/* Lamp Hero Section */}
      <LampContainer className="min-h-[45vh] sm:min-h-[50vh] md:min-h-[55vh]">
        <motion.h1
          initial={{ opacity: 0.5, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className="mt-3 sm:mt-4 md:mt-6 lg:mt-8 bg-gradient-to-br from-accent to-accent/80 bg-clip-text text-center text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-transparent px-4"
        >
          ब्राह्मी लिपि खेल
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto font-medium mt-2 sm:mt-3 md:mt-4 px-4 text-left sm:text-center"
        >
          इंटरैक्टिव और आकर्षक खेलों के माध्यम से प्राचीन ब्राह्मी लिपि का अन्वेषण करें
        </motion.p>
      </LampContainer>
      
      <div className="relative z-20 container mx-auto px-4 sm:px-6 py-4 sm:py-6 md:py-8 lg:py-12 -mt-10 sm:-mt-20 md:-mt-32 lg:-mt-40">
        {/* Games Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6 max-w-7xl mx-auto">
          {games.map((game, index) => {
            const Icon = game.icon;
            return (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                onHoverStart={() => setHoveredGame(game.id)}
                onHoverEnd={() => setHoveredGame(null)}
                className="h-full"
              >
                <Link href={game.link} className="h-full block">
                  <CardSpotlight className="bg-dark-200 border border-dark-400 shadow-2xl rounded-2xl sm:rounded-3xl h-full flex flex-col">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="p-4 sm:p-5 md:p-6 h-full cursor-pointer relative overflow-hidden flex flex-col"
                    >
                      {/* Meteor Effect Background */}
                      <MeteorEffect 
                        meteorColor="#00ff88" 
                        meteorCount={30} 
                        speed={1.5}
                        className="opacity-30"
                      />

                      {/* Gradient overlay on hover */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-br ${game.gradient} opacity-0 transition-opacity duration-500 z-10`}
                        animate={{
                          opacity: hoveredGame === game.id ? 0.1 : 0,
                        }}
                      />

                      {/* Icon */}
                      <motion.div
                        animate={{
                          rotate: hoveredGame === game.id ? [0, -10, 10, -10, 0] : 0,
                          scale: hoveredGame === game.id ? 1.15 : 1,
                        }}
                        transition={{ duration: 0.5 }}
                        className="mb-3 sm:mb-4 relative z-20"
                      >
                        <Icon className={`w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-accent drop-shadow-lg`} />
                        {hoveredGame === game.id && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1, rotate: 360 }}
                            className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2"
                          >
                            <Star className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-accent fill-accent" />
                          </motion.div>
                        )}
                      </motion.div>

                      {/* Content */}
                      <div className="relative z-20 flex-grow flex flex-col">
                        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3 drop-shadow-lg leading-tight">
                          {game.title}
                        </h2>
                        <p className="text-white/70 text-xs sm:text-sm md:text-base leading-snug flex-grow mb-3 sm:mb-4">
                          {game.description}
                        </p>

                        {/* Play button */}
                        <motion.div
                          initial={{ x: -20, opacity: 0 }}
                          animate={{
                            x: hoveredGame === game.id ? 0 : -20,
                            opacity: hoveredGame === game.id ? 1 : 0,
                          }}
                          className="mt-auto"
                        >
                          <span className={`inline-flex items-center gap-2 text-dark font-bold text-sm sm:text-base md:text-lg bg-gradient-to-r ${game.gradient} px-3 sm:px-4 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-lg sm:rounded-xl shadow-lg`}>
                            खेलें <motion.span animate={{ x: hoveredGame === game.id ? 5 : 0 }}>→</motion.span>
                          </span>
                        </motion.div>
                      </div>
                    </motion.div>
                  </CardSpotlight>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="text-center mt-8 sm:mt-12 md:mt-16 text-white/60 px-4"
        >
          <p className="text-sm sm:text-base md:text-lg font-medium">
            भारतीय उपमहाद्वीप की सबसे पुरानी लेखन प्रणालियों में से एक के बारे में जानें
          </p>
        </motion.div>
      </div>
    </div>
  );
}

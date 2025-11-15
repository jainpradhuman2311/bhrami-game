'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, XCircle, RotateCcw, Sparkles, Trash2, Lightbulb, Trophy } from 'lucide-react';
import { brahmiConsonants, brahmiVowels, brahmiWords } from '@/data/brahmiData';
import { CardSpotlight } from '@/components/CardSpotlight';
import { BackgroundLines } from '@/components/BackgroundLines';

export default function WordBuilder() {
  const [selectedChars, setSelectedChars] = useState<string[]>([]);
  const [targetWord, setTargetWord] = useState(brahmiWords[0]);
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [showCelebration, setShowCelebration] = useState(false);
  const [hoveredChar, setHoveredChar] = useState<string | null>(null);

  const handleCharClick = (char: string) => {
    setSelectedChars([...selectedChars, char]);
    setIsCorrect(null);
  };

  const handleRemoveChar = (index: number) => {
    setSelectedChars(selectedChars.filter((_, i) => i !== index));
    setIsCorrect(null);
  };

  const handleClear = () => {
    setSelectedChars([]);
    setIsCorrect(null);
  };

  const handleCheck = () => {
    const builtWord = selectedChars.join('');
    if (builtWord === targetWord.brahmi) {
      setIsCorrect(true);
      setScore(score + 10);
      setShowCelebration(true);
      setTimeout(() => {
        nextWord();
        setShowCelebration(false);
      }, 2000);
    } else {
      setIsCorrect(false);
    }
  };

  const nextWord = () => {
    const currentIndex = brahmiWords.findIndex(w => w.brahmi === targetWord.brahmi);
    const nextIndex = (currentIndex + 1) % brahmiWords.length;
    setTargetWord(brahmiWords[nextIndex]);
    setSelectedChars([]);
    setIsCorrect(null);
    setShowHint(false);
    if (nextIndex === 0) {
      setLevel(level + 1);
    }
  };

  return (
    <div className="min-h-screen bg-dark p-3 sm:p-4 md:p-6 relative overflow-hidden">
      {/* Background Lines Effect */}
      <BackgroundLines lineColor="#06b6d4" lineCount={40} />

      {/* Celebration particles */}
      <AnimatePresence>
        {showCelebration && (
          <>
            {[...Array(25)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, x: '50%', y: '50%' }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1.5, 0],
                  x: Math.random() * 800 - 400 + 'px',
                  y: Math.random() * 800 - 400 + 'px',
                  rotate: Math.random() * 360,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, delay: i * 0.08 }}
                className="absolute top-1/2 left-1/2 z-30"
              >
                <Sparkles className="w-10 h-10 text-accent-cyan" />
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>

      <div className="container mx-auto max-w-7xl relative z-20 px-2 sm:px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-accent-cyan mb-3 sm:mb-4 transition-colors group font-semibold text-sm sm:text-base">
            <motion.div whileHover={{ x: -5 }}>
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            </motion.div>
            होम पर वापस जाएं
          </Link>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-2 drop-shadow-lg">
                ब्राह्मी शब्द निर्माता
              </h1>
              <p className="text-white/70 text-sm sm:text-base md:text-lg font-medium">ब्राह्मी अक्षरों का उपयोग करके शब्द बनाएं</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-full sm:w-auto bg-dark-200 border border-dark-400 rounded-xl p-3 sm:p-4 shadow-lg"
            >
              <div className="flex items-center gap-2 text-accent-cyan mb-1">
                <Trophy className="w-5 h-5 sm:w-6 sm:h-6 fill-accent-cyan" />
                <span className="text-xl sm:text-2xl md:text-3xl font-bold">अंक: {score}</span>
              </div>
              <div className="text-white/80 text-sm sm:text-base font-semibold">स्तर: {level}</div>
            </motion.div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Left Column - Target Word */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <CardSpotlight>
              <div className="bg-dark-200 border border-dark-400 rounded-2xl sm:rounded-3xl p-4 sm:p-6 mb-4 sm:mb-6 shadow-2xl">
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">इस शब्द को बनाएं:</h2>
                  <div className="text-center mb-4 sm:mb-6">
                    <motion.div
                      animate={{
                        scale: isCorrect ? [1, 1.2, 1] : 1,
                      }}
                      transition={{ duration: 0.5 }}
                      className="text-5xl sm:text-6xl md:text-7xl font-bold text-accent-cyan mb-3 sm:mb-4 font-serif drop-shadow-2xl"
                    >
                      {targetWord.devanagari}
                    </motion.div>
                    <div className="text-white text-base sm:text-lg md:text-xl mb-2 font-semibold">{targetWord.english}</div>
                    <div className="text-white/70 text-sm sm:text-base">{targetWord.roman}</div>
                  </div>

                  {/* Hint */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowHint(!showHint)}
                    className="w-full px-4 py-3 bg-dark-300 text-white rounded-xl border border-dark-500 mb-4 flex items-center justify-center gap-2 hover:bg-dark-400 hover:border-accent-cyan transition-colors"
                  >
                    <Lightbulb className="w-5 h-5" />
                    {showHint ? 'संकेत छुपाएं' : 'संकेत दिखाएं'}
                  </motion.button>

                  {showHint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="p-4 bg-dark-300 border border-accent-cyan rounded-xl"
                    >
                      <div className="text-white font-semibold mb-2 flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-accent-cyan" />
                        संकेत:
                      </div>
                      <div className="text-white text-3xl font-serif">{targetWord.brahmi}</div>
                    </motion.div>
                  )}
                </div>
              </CardSpotlight>

            {/* Built Word Display */}
            <CardSpotlight>
              <div className="bg-dark-200 border border-dark-400 rounded-3xl p-6 shadow-2xl">
                <h2 className="text-2xl font-bold text-white mb-4">आपका शब्द:</h2>
                  <div className="min-h-[150px] bg-dark-300 rounded-2xl p-6 mb-4 flex flex-wrap gap-3 items-center justify-center border border-dark-500">
                    {selectedChars.length === 0 ? (
                      <div className="text-white/40 text-lg">अक्षरों पर क्लिक करके शब्द बनाएं...</div>
                    ) : (
                      <AnimatePresence>
                        {selectedChars.map((char, index) => (
                          <motion.div
                            key={`${char}-${index}`}
                            initial={{ scale: 0, rotate: -180, opacity: 0 }}
                            animate={{ scale: 1, rotate: 0, opacity: 1 }}
                            exit={{ scale: 0, rotate: 180, opacity: 0 }}
                            whileHover={{ scale: 1.2, zIndex: 10 }}
                            className="relative group"
                          >
                            <div className="text-6xl font-bold text-accent-cyan font-serif cursor-pointer drop-shadow-lg">
                              {char}
                            </div>
                            <motion.button
                              whileHover={{ scale: 1.3 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleRemoveChar(index)}
                              className="absolute -top-2 -right-2 w-7 h-7 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                            >
                              <XCircle className="w-5 h-5 text-white" />
                            </motion.button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="space-y-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleCheck}
                      disabled={selectedChars.length === 0 || isCorrect === true}
                      className="w-full px-6 py-4 bg-gradient-to-r from-accent-cyan to-accent text-dark font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed text-lg shadow-lg hover:shadow-xl transition-shadow"
                    >
                      शब्द जांचें
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleClear}
                      className="w-full px-6 py-4 bg-dark-300 text-white font-semibold rounded-xl border border-dark-500 flex items-center justify-center gap-2 hover:bg-dark-400 hover:border-accent-cyan transition-colors shadow-md"
                    >
                      <Trash2 className="w-5 h-5" />
                      साफ करें
                    </motion.button>
                  </div>

                  {/* Feedback */}
                  <AnimatePresence>
                    {isCorrect === true && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-4 flex items-center gap-3 p-4 bg-dark-300 border-2 border-accent-cyan rounded-xl shadow-md"
                      >
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 0.5 }}
                        >
                          <CheckCircle className="w-7 h-7 text-accent-cyan" />
                        </motion.div>
                        <span className="text-white font-bold text-lg">बिल्कुल सही! +10 अंक</span>
                        <motion.div
                          animate={{ rotate: 360, scale: [1, 1.3, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="ml-auto"
                        >
                          <Sparkles className="w-7 h-7 text-accent-cyan" />
                        </motion.div>
                      </motion.div>
                    )}
                    {isCorrect === false && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, x: -10 }}
                        animate={{ opacity: 1, y: 0, x: [10, -10, 10, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ x: { duration: 0.5, repeat: 2 } }}
                        className="mt-4 flex items-center gap-3 p-4 bg-red-900/30 border-2 border-red-500 rounded-xl shadow-md"
                      >
                        <XCircle className="w-7 h-7 text-red-400" />
                        <span className="text-red-300 font-bold text-lg">सही नहीं है। फिर से कोशिश करें!</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </CardSpotlight>
          </motion.div>

          {/* Right Column - Character Palette */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <CardSpotlight>
              <div className="bg-dark-200 border border-dark-400 rounded-3xl p-6 shadow-2xl">
                <h2 className="text-3xl font-bold text-white mb-6">अक्षर पैलेट</h2>

                  {/* Consonants */}
                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent-cyan rounded-full"></span>
                      व्यंजन
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-3">
                      {brahmiConsonants.map((char, index) => (
                        <motion.button
                          key={index}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.02, type: 'spring' }}
                          whileHover={{ 
                            scale: 1.15, 
                            y: -8,
                            rotate: [0, -5, 5, 0],
                          }}
                          whileTap={{ scale: 0.9 }}
                          onHoverStart={() => setHoveredChar(char.brahmi)}
                          onHoverEnd={() => setHoveredChar(null)}
                          onClick={() => handleCharClick(char.brahmi)}
                          className="aspect-square bg-dark-300 border-2 border-dark-500 rounded-xl p-3 hover:border-accent-cyan hover:bg-dark-400 transition-all group shadow-md relative"
                        >
                          <div className="text-4xl font-bold text-accent-cyan font-serif mb-1 drop-shadow-lg">
                            {char.brahmi}
                          </div>
                          <div className="text-xs text-white/60 group-hover:text-white transition-colors font-semibold">
                            {char.roman}
                          </div>
                          {hoveredChar === char.brahmi && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute -top-2 -right-2"
                            >
                              <Sparkles className="w-5 h-5 text-accent-cyan" />
                            </motion.div>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Vowels */}
                  <div>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      स्वर
                    </h3>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 sm:gap-3">
                      {brahmiVowels.map((char, index) => (
                        <motion.button
                          key={index}
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: (brahmiConsonants.length + index) * 0.02, type: 'spring' }}
                          whileHover={{ 
                            scale: 1.15, 
                            y: -8,
                            rotate: [0, 5, -5, 0],
                          }}
                          whileTap={{ scale: 0.9 }}
                          onHoverStart={() => setHoveredChar(char.brahmi)}
                          onHoverEnd={() => setHoveredChar(null)}
                          onClick={() => handleCharClick(char.brahmi)}
                          className="aspect-square bg-dark-400 border-2 border-accent rounded-xl p-3 hover:border-accent-cyan hover:bg-dark-500 transition-all group shadow-md relative"
                        >
                          <div className="text-4xl font-bold text-accent font-serif mb-1 drop-shadow-lg">
                            {char.brahmi}
                          </div>
                          <div className="text-xs text-white/60 group-hover:text-white transition-colors font-semibold">
                            {char.roman}
                          </div>
                          {hoveredChar === char.brahmi && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute -top-2 -right-2"
                            >
                              <Sparkles className="w-5 h-5 text-accent" />
                            </motion.div>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>
              </CardSpotlight>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, XCircle, Sparkles, RotateCcw, Lightbulb, Trophy, Eye } from 'lucide-react';
import { inscriptions } from '@/data/brahmiData';
import { CardSpotlight } from '@/components/CardSpotlight';
import { EncryptedText } from '@/components/EncryptedText';

export default function InscriptionDecoder() {
  const [currentInscription, setCurrentInscription] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [decoded, setDecoded] = useState(false);
  const [score, setScore] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [shouldReveal, setShouldReveal] = useState(false);

  const inscription = inscriptions[currentInscription];
  const correctAnswer = inscription.translation.toLowerCase().trim();
  const userAnswer = userInput.toLowerCase().trim();

  const handleCheck = () => {
    if (userAnswer === correctAnswer) {
      setIsCorrect(true);
      setDecoded(true);
      setScore(score + 10);
      setShowCelebration(true);
      setShouldReveal(true);
      setTimeout(() => setShowCelebration(false), 3000);
    } else {
      setIsCorrect(false);
    }
  };

  const handleNext = () => {
    if (currentInscription < inscriptions.length - 1) {
      setCurrentInscription(currentInscription + 1);
      setUserInput('');
      setIsCorrect(null);
      setDecoded(false);
      setShowHint(false);
      setShowAnswer(false);
      setShouldReveal(false);
    }
  };

  const handleReset = () => {
    setUserInput('');
    setIsCorrect(null);
    setDecoded(false);
    setShowHint(false);
    setShowAnswer(false);
    setShouldReveal(false);
  };

  const handleShowAnswer = () => {
    setShowAnswer(true);
    setDecoded(true);
    setShouldReveal(true);
  };

  return (
    <div className="min-h-screen bg-dark p-3 sm:p-4 md:p-6 relative overflow-hidden">

      {/* Celebration particles */}
      <AnimatePresence>
        {showCelebration && (
          <>
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, x: '50%', y: '50%' }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  x: Math.random() * 600 - 300 + 'px',
                  y: Math.random() * 600 - 300 + 'px',
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 2, delay: i * 0.1 }}
                className="absolute top-1/2 left-1/2 z-30"
              >
                <Sparkles className="w-8 h-8 text-accent" />
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>

      <div className="container mx-auto max-w-4xl relative z-20 px-2 sm:px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-accent mb-3 sm:mb-4 transition-colors group font-semibold text-sm sm:text-base">
            <motion.div whileHover={{ x: -5 }}>
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            </motion.div>
            होम पर वापस जाएं
          </Link>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-2 drop-shadow-lg">
                प्राचीन शिलालेख डिकोडर
              </h1>
              <p className="text-white/70 text-sm sm:text-base md:text-lg font-medium">प्राचीन ब्राह्मी शिलालेखों को डिकोड करें</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-full sm:w-auto bg-dark-200 border border-dark-400 rounded-xl p-3 sm:p-4 shadow-lg"
            >
              <div className="flex items-center gap-2 text-accent mb-1">
                <Trophy className="w-5 h-5 sm:w-6 sm:h-6 fill-accent" />
                <span className="text-xl sm:text-2xl md:text-3xl font-bold">अंक: {score}</span>
              </div>
              <div className="text-white/80 text-sm sm:text-base font-semibold">
                {currentInscription + 1} / {inscriptions.length}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Inscription Card */}
        <CardSpotlight>
          <motion.div
            key={currentInscription}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-dark-200 border border-dark-400 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 mb-4 sm:mb-6 shadow-2xl"
          >
              {/* Inscription Display */}
              <div className="text-center mb-6 sm:mb-8">
                <motion.div
                  animate={{
                    scale: decoded ? [1, 1.15, 1] : 1,
                  }}
                  transition={{ duration: 0.6 }}
                  className="mb-6 relative"
                >
                  <div className="text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-bold text-accent mb-3 sm:mb-4 font-serif drop-shadow-2xl">
                    {inscription.brahmi}
                  </div>
                  <div className="text-sm text-white/60 mb-2 font-semibold">प्राचीन ब्राह्मी लिपि</div>
                  {decoded && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1, rotate: 360 }}
                      className="absolute top-0 right-0"
                    >
                      <Sparkles className="w-12 h-12 text-accent" />
                    </motion.div>
                  )}
                </motion.div>

                {/* Info Cards */}
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-dark-300 border border-dark-500 rounded-xl p-5 shadow-md"
                  >
                    <div className="text-white/60 text-sm mb-2 font-semibold">काल</div>
                    <div className="text-white font-bold text-lg">{inscription.period}</div>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-dark-300 border border-dark-500 rounded-xl p-5 shadow-md"
                  >
                    <div className="text-white/60 text-sm mb-2 font-semibold">स्थान</div>
                    <div className="text-white font-bold text-lg">{inscription.location}</div>
                  </motion.div>
                </div>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-white/80 text-lg md:text-xl italic bg-dark-300 border border-dark-500 rounded-xl p-4"
                >
                  {inscription.description}
                </motion.p>
              </div>

              {/* Input Section */}
              <div className="space-y-4">
                <div>
                  <label className="block text-white font-bold mb-3 text-lg">अनुवाद दर्ज करें:</label>
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type="text"
                    value={userInput}
                    onChange={(e) => {
                      setUserInput(e.target.value);
                      setIsCorrect(null);
                    }}
                    onKeyPress={(e) => e.key === 'Enter' && handleCheck()}
                    disabled={decoded}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 md:py-5 rounded-lg sm:rounded-xl bg-dark-300 border-2 border-dark-500 text-white text-base sm:text-lg md:text-xl focus:outline-none focus:border-accent disabled:opacity-50 transition-all shadow-md"
                    placeholder="अपना उत्तर टाइप करें..."
                  />
                </div>

                {/* Feedback */}
                <AnimatePresence>
                  {isCorrect === true && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-4 p-5 bg-dark-300 border-2 border-accent rounded-xl shadow-md"
                    >
                      <motion.div
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 0.5 }}
                      >
                        <CheckCircle className="w-8 h-8 text-accent" />
                      </motion.div>
                      <span className="text-white font-bold text-lg">सही! बहुत बढ़िया!</span>
                      <motion.div
                        animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="ml-auto"
                      >
                        <Sparkles className="w-8 h-8 text-accent" />
                      </motion.div>
                    </motion.div>
                  )}
                  {isCorrect === false && (
                    <motion.div
                      initial={{ opacity: 0, y: -10, x: -10 }}
                      animate={{ opacity: 1, y: 0, x: [10, -10, 10, 0] }}
                      exit={{ opacity: 0 }}
                      transition={{ x: { duration: 0.5, repeat: 2 } }}
                      className="flex items-center gap-4 p-5 bg-red-900/30 border-2 border-red-500 rounded-xl shadow-md"
                    >
                      <XCircle className="w-8 h-8 text-red-400" />
                      <span className="text-red-300 font-bold text-lg">फिर से कोशिश करें!</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Decoded Answer with Encrypted Text */}
                {(decoded || showAnswer) && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="mt-6 p-6 bg-dark-300 border-2 border-accent rounded-xl shadow-md"
                  >
                    <div className="text-accent font-bold mb-2 text-lg flex items-center gap-2">
                      {showAnswer && !isCorrect && <Eye className="w-5 h-5" />}
                      अनुवाद:
                    </div>
                    <div className="text-4xl font-bold text-white mb-3 min-h-[60px]">
                      {shouldReveal ? (
                        <EncryptedText 
                          text={inscription.translation} 
                          className="text-accent"
                          revealSpeed={30}
                        />
                      ) : (
                        inscription.translation
                      )}
                    </div>
                    <div className="text-white/80 text-lg">{inscription.description}</div>
                  </motion.div>
                )}

                {/* Actions */}
                <div className="flex gap-4 mt-6 flex-wrap">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCheck}
                    disabled={decoded || !userInput}
                      className="flex-1 px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-gradient-to-r from-accent to-accent-cyan text-dark font-bold rounded-lg sm:rounded-xl disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base md:text-lg shadow-lg hover:shadow-xl transition-shadow min-h-[44px]"
                  >
                    उत्तर जांचें
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleShowAnswer}
                    disabled={showAnswer || decoded}
                      className="px-4 sm:px-6 py-3 sm:py-4 bg-dark-300 text-white font-semibold rounded-lg sm:rounded-xl border-2 border-dark-500 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-dark-400 transition-colors shadow-md min-h-[44px] text-sm sm:text-base"
                  >
                    <Eye className="w-5 h-5" />
                    उत्तर देखें
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowHint(!showHint)}
                    className="px-6 py-4 bg-dark-300 text-white font-semibold rounded-xl border-2 border-dark-500 flex items-center gap-2 hover:bg-dark-400 transition-colors shadow-md"
                  >
                    <Lightbulb className="w-5 h-5" />
                    {showHint ? 'संकेत छुपाएं' : 'संकेत दिखाएं'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05, rotate: 180 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleReset}
                      className="px-4 sm:px-6 py-3 sm:py-4 bg-dark-300 text-white font-semibold rounded-lg sm:rounded-xl border-2 border-dark-500 hover:bg-dark-400 transition-colors shadow-md min-h-[44px] text-sm sm:text-base"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </motion.button>
                </div>

                {/* Hint */}
                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-4 p-5 bg-dark-300 border-2 border-accent rounded-xl shadow-md"
                  >
                    <div className="text-white font-bold mb-2 flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-accent" />
                      संकेत:
                    </div>
                    <div className="text-white text-lg">
                      पहला अक्षर है: <span className="font-bold text-2xl text-accent">{inscription.translation[0]}</span>
                    </div>
                  </motion.div>
                )}

                {/* Next Button */}
                {decoded && currentInscription < inscriptions.length - 1 && (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNext}
                    className="w-full px-8 py-5 bg-gradient-to-r from-accent to-accent-cyan text-dark font-bold rounded-xl mt-4 text-lg shadow-lg hover:shadow-xl transition-shadow"
                  >
                    अगला शिलालेख →
                  </motion.button>
                )}
              </div>
            </motion.div>
          </CardSpotlight>

        {/* Progress Bar */}
        <div className="bg-dark-200 border border-dark-400 rounded-full h-4 overflow-hidden shadow-md">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentInscription + 1) / inscriptions.length) * 100}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-accent to-accent-cyan shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}

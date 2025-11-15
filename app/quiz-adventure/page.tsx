'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle, XCircle, Trophy, RotateCcw, Sparkles, Star } from 'lucide-react';
import { quizQuestions } from '@/data/brahmiData';
import { CardSpotlight } from '@/components/CardSpotlight';

export default function QuizAdventure() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  const question = quizQuestions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  const handleAnswer = (answerIndex: number) => {
    if (answered) return;
    setSelectedAnswer(answerIndex);
    setAnswered(true);
    setShowResult(true);
    if (answerIndex === question.correctAnswer) {
      setScore(score + 1);
      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2000);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setAnswered(false);
    } else {
      setQuizComplete(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswered(false);
    setQuizComplete(false);
  };

  const getScorePercentage = () => {
    return Math.round((score / quizQuestions.length) * 100);
  };

  return (
    <div className="min-h-screen bg-dark p-4 relative overflow-hidden">

      {/* Celebration particles */}
      <AnimatePresence>
        {showCelebration && (
          <>
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, x: '50%', y: '50%' }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  x: Math.random() * 500 - 250 + 'px',
                  y: Math.random() * 500 - 250 + 'px',
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, delay: i * 0.1 }}
                className="absolute top-1/2 left-1/2 z-30"
              >
                <Star className="w-6 h-6 text-accent-purple fill-accent-purple" />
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
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-accent-purple mb-3 sm:mb-4 transition-colors group font-semibold text-sm sm:text-base">
            <motion.div whileHover={{ x: -5 }}>
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            </motion.div>
            होम पर वापस जाएं
          </Link>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-2 drop-shadow-lg">
                ब्राह्मी क्विज़ एडवेंचर
              </h1>
              <p className="text-white/70 text-sm sm:text-base md:text-lg font-medium">ब्राह्मी लिपि के बारे में अपने ज्ञान का परीक्षण करें</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-full sm:w-auto bg-dark-200 border border-dark-400 rounded-xl p-3 sm:p-4 shadow-lg"
            >
              <div className="flex items-center gap-2 text-accent-purple">
                <Trophy className="w-5 h-5 sm:w-6 sm:h-6 fill-accent-purple" />
                <span className="text-xl sm:text-2xl md:text-3xl font-bold">{score}/{quizQuestions.length}</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {!quizComplete ? (
          <CardSpotlight>
            <motion.div
              key={currentQuestion}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-dark-200 border border-dark-400 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 shadow-2xl"
            >
                {/* Question Number */}
                <div className="flex items-center justify-between mb-6">
                  <div className="text-white/80 font-semibold text-lg">
                    प्रश्न {currentQuestion + 1} / {quizQuestions.length}
                  </div>
                  <div className="text-white/80 font-semibold">
                    {getScorePercentage()}% सही
                  </div>
                </div>

                {/* Question */}
                <div className="mb-8">
                  <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 sm:mb-6 leading-relaxed">
                    {question.question}
                  </h2>

                  {/* Character Recognition Question */}
                  {question.type === 'character-recognition' && question.brahmiChar && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                      className="text-center mb-6 bg-dark-300 rounded-2xl p-8 border border-dark-500 shadow-lg"
                    >
                      <div className="text-9xl font-bold text-accent-purple mb-4 font-serif drop-shadow-2xl">
                        {question.brahmiChar}
                      </div>
                      <div className="text-white/80 text-lg font-semibold">इस ब्राह्मी अक्षर की पहचान करें</div>
                    </motion.div>
                  )}
                </div>

                {/* Options */}
                <div className="space-y-4 mb-6">
                  {question.options?.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrectOption = index === question.correctAnswer;
                    const showCorrect = showResult && isCorrectOption;
                    const showIncorrect = showResult && isSelected && !isCorrectOption;

                    return (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={!answered ? { scale: 1.02, x: 10 } : {}}
                        whileTap={!answered ? { scale: 0.98 } : {}}
                        onClick={() => handleAnswer(index)}
                        disabled={answered}
                        className={`w-full text-left p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl border-2 transition-all text-base sm:text-lg ${
                          showCorrect
                            ? 'bg-dark-300 border-accent-purple shadow-lg'
                            : showIncorrect
                            ? 'bg-red-900/30 border-red-500'
                            : isSelected
                            ? 'bg-dark-300 border-accent-purple shadow-lg'
                            : 'bg-dark-300 border-dark-500 hover:border-accent-purple hover:bg-dark-400'
                        } disabled:cursor-not-allowed`}
                      >
                        <div className="flex items-center gap-4">
                          <motion.div
                            animate={isSelected ? { scale: [1, 1.2, 1] } : {}}
                            className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${
                              showCorrect
                                ? 'bg-accent-purple text-white'
                                : showIncorrect
                                ? 'bg-red-500 text-white'
                                : isSelected
                                ? 'bg-accent-purple text-white'
                                : 'bg-dark-400 text-white'
                            }`}
                          >
                            {String.fromCharCode(65 + index)}
                          </motion.div>
                          <span className="text-white font-semibold flex-1">{option}</span>
                          {showCorrect && (
                            <motion.div
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                            >
                              <CheckCircle className="w-7 h-7 text-accent-purple" />
                            </motion.div>
                          )}
                          {showIncorrect && (
                            <motion.div
                              initial={{ scale: 0, rotate: 180 }}
                              animate={{ scale: 1, rotate: 0 }}
                            >
                              <XCircle className="w-7 h-7 text-red-400" />
                            </motion.div>
                          )}
                        </div>
                      </motion.button>
                    );
                  })}

                  {/* True/False Options */}
                  {question.type === 'true-false' && (
                    <>
                      {['सही', 'गलत'].map((option, index) => {
                        const isSelected = selectedAnswer === index;
                        const isCorrectOption = index === question.correctAnswer;
                        const showCorrect = showResult && isCorrectOption;
                        const showIncorrect = showResult && isSelected && !isCorrectOption;

                        return (
                          <motion.button
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={!answered ? { scale: 1.02 } : {}}
                            whileTap={!answered ? { scale: 0.98 } : {}}
                            onClick={() => handleAnswer(index)}
                            disabled={answered}
                            className={`w-full text-left p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl border-2 transition-all text-lg sm:text-xl font-bold ${
                              showCorrect
                                ? 'bg-dark-300 border-accent-purple shadow-lg'
                                : showIncorrect
                                ? 'bg-red-900/30 border-red-500'
                                : isSelected
                                ? 'bg-dark-300 border-accent-purple shadow-lg'
                                : 'bg-dark-300 border-dark-500 hover:border-accent-purple hover:bg-dark-400'
                            } disabled:cursor-not-allowed`}
                          >
                            <div className="flex items-center gap-4">
                              <span className="text-white">{option}</span>
                              {showCorrect && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1, rotate: 360 }}
                                  className="ml-auto"
                                >
                                  <CheckCircle className="w-7 h-7 text-accent-purple" />
                                </motion.div>
                              )}
                              {showIncorrect && (
                                <motion.div
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="ml-auto"
                                >
                                  <XCircle className="w-7 h-7 text-red-400" />
                                </motion.div>
                              )}
                            </div>
                          </motion.button>
                        );
                      })}
                    </>
                  )}
                </div>

                {/* Explanation */}
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className={`p-4 sm:p-5 md:p-6 rounded-lg sm:rounded-xl mb-4 sm:mb-6 ${
                      isCorrect ? 'bg-dark-300 border-2 border-accent-purple' : 'bg-dark-300 border-2 border-dark-500'
                    }`}
                  >
                    <div className={`font-bold mb-2 text-lg flex items-center gap-2 ${isCorrect ? 'text-accent-purple' : 'text-white/80'}`}>
                      {isCorrect ? (
                        <>
                          <CheckCircle className="w-6 h-6 text-accent-purple" />
                          सही!
                        </>
                      ) : (
                        'व्याख्या:'
                      )}
                    </div>
                    <div className="text-white/90 text-lg">{question.explanation}</div>
                  </motion.div>
                )}

                {/* Next Button */}
                {answered && (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNext}
                    className="w-full px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-accent-purple to-accent-blue text-white font-bold rounded-lg sm:rounded-xl text-base sm:text-lg shadow-lg hover:shadow-xl transition-shadow min-h-[48px]"
                  >
                    {currentQuestion < quizQuestions.length - 1 ? 'अगला प्रश्न →' : 'परिणाम देखें'}
                  </motion.button>
                )}
              </motion.div>
            </CardSpotlight>
        ) : (
          <CardSpotlight>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-dark-200 border border-dark-400 rounded-3xl p-12 text-center shadow-2xl"
            >
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="mb-6"
                >
                  <Trophy className="w-32 h-32 text-accent-purple mx-auto drop-shadow-2xl fill-accent-purple" />
                </motion.div>
                <h2 className="text-5xl font-bold text-white mb-4">क्विज़ पूर्ण!</h2>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', delay: 0.2 }}
                  className="text-7xl font-bold text-accent-purple mb-2"
                >
                  {getScorePercentage()}%
                </motion.div>
                <div className="text-2xl text-white/80 mb-8 font-semibold">
                  आपने {score} में से {quizQuestions.length} अंक प्राप्त किए
                </div>

                {getScorePercentage() >= 80 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.3 }}
                    className="mb-6"
                  >
                    <Sparkles className="w-20 h-20 text-accent-purple mx-auto" />
                    <div className="text-3xl font-bold text-accent-purple mt-2">उत्कृष्ट कार्य!</div>
                  </motion.div>
                )}

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleRestart}
                  className="px-10 py-5 bg-gradient-to-r from-accent-purple to-accent-blue text-white font-bold rounded-xl text-lg shadow-lg hover:shadow-xl transition-shadow inline-flex items-center gap-2"
                >
                  <RotateCcw className="w-6 h-6" />
                  फिर से खेलें
                </motion.button>
              </motion.div>
            </CardSpotlight>
        )}

        {/* Progress Bar */}
        <div className="mt-8 bg-dark-200 border border-dark-400 rounded-full h-4 overflow-hidden shadow-md">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-accent-purple to-accent-blue shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}

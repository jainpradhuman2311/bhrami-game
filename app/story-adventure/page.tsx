'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Sparkles, Star, RotateCcw, Play, CheckCircle, XCircle } from 'lucide-react';
import { storyScenes, StoryScene, chapterQuizzes } from '@/data/storyData';
import { CardSpotlight } from '@/components/CardSpotlight';
import { FemaleScientist, MaleProfessional, MaleProfessor } from '@/components/CharacterAvatars';
import { MeteorEffect } from '@/components/MeteorEffect';
import { BackgroundLines } from '@/components/BackgroundLines';

export default function StoryAdventure() {
  const [currentScene, setCurrentScene] = useState(1);
  const [currentDialogue, setCurrentDialogue] = useState(0);
  const [showActions, setShowActions] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null);

  const scene = storyScenes.find((s) => s.id === currentScene);
  const dialogue = scene?.dialogue[currentDialogue];

  const handleNextDialogue = () => {
    if (scene && currentDialogue < scene.dialogue.length - 1) {
      setCurrentDialogue(currentDialogue + 1);
    } else {
      const quiz = chapterQuizzes.find((q) => q.chapterId === currentScene);
      if (quiz && scene && !scene.isEnd) {
        setShowQuiz(true);
      } else {
        setShowActions(true);
      }
    }
  };

  const handleQuizAnswer = (answerIndex: number, correctAnswer: number) => {
    setSelectedAnswer(answerIndex);
    setQuizAnswered(true);
    if (answerIndex === correctAnswer) {
      setScore(score + 10);
    }
  };

  const handleQuizContinue = () => {
    setShowQuiz(false);
    setShowActions(true);
    setSelectedAnswer(null);
    setQuizAnswered(false);
  };

  const handleAction = (nextScene: number) => {
    setCurrentScene(nextScene);
    setCurrentDialogue(0);
    setShowActions(false);
    setShowQuiz(false);
    setSelectedAnswer(null);
    setQuizAnswered(false);
    setSelectedCharacter(null);
  };

  const handleRestart = () => {
    setCurrentScene(1);
    setCurrentDialogue(0);
    setShowActions(false);
    setShowQuiz(false);
    setSelectedAnswer(null);
    setQuizAnswered(false);
    setScore(0);
    setSelectedCharacter(null);
  };

  const currentQuiz = chapterQuizzes.find((q) => q.chapterId === currentScene);

  const getCharacterEmotion = (emotion: string) => {
    const emotions: Record<string, string> = {
      happy: '😊',
      excited: '🎉',
      thinking: '🤔',
      surprised: '😲',
      neutral: '😐',
    };
    return emotions[emotion] || '😊';
  };

  const getCharacterPosition = (position: string) => {
    const positions: Record<string, string> = {
      left: 'flex-start',
      right: 'flex-end',
      center: 'center',
    };
    return positions[position] || 'flex-start';
  };

  if (!scene) return null;

  return (
    <div className="min-h-screen bg-dark p-3 sm:p-4 md:p-6 relative overflow-hidden">
      {/* Background Effects */}
      <BackgroundLines lineColor="#3b82f6" lineCount={30} className="opacity-20" />
      
      <div className="container mx-auto max-w-6xl relative z-20 px-2 sm:px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 sm:mb-6"
        >
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-accent-blue mb-3 sm:mb-4 transition-colors group font-semibold text-sm sm:text-base">
            <motion.div whileHover={{ x: -5 }}>
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            </motion.div>
            होम पर वापस जाएं
          </Link>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex-1">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-white mb-2 drop-shadow-lg flex items-center gap-2 sm:gap-3">
                <BookOpen className="w-6 h-6 sm:w-8 sm:h-10 md:w-12 md:h-12 text-accent-blue flex-shrink-0" />
                <span>ब्राह्मी कहानी साहस</span>
              </h1>
              <p className="text-white/70 text-sm sm:text-base md:text-lg font-medium">एक इंटरैक्टिव कहानी के माध्यम से ब्राह्मी लिपि सीखें</p>
            </div>
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-full sm:w-auto bg-dark-200 border border-dark-400 rounded-xl p-3 sm:p-4 shadow-lg"
            >
              <div className="flex items-center gap-2 text-accent-blue mb-1">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-accent-blue" />
                <span className="text-lg sm:text-xl font-bold">अंक: {score}</span>
              </div>
              <div className="text-white/80 text-xs sm:text-sm font-semibold">दृश्य {currentScene} / {storyScenes.length}</div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scene Card */}
        <CardSpotlight>
          <motion.div
            key={currentScene}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-dark-200 border border-dark-400 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl mb-4 sm:mb-6 relative overflow-hidden"
          >
            {/* Meteor Effect Background */}
            <MeteorEffect 
              meteorColor="#3b82f6" 
              meteorCount={20} 
              speed={1}
              className="opacity-15"
            />
              {/* Scene Title */}
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 text-center relative z-10"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 drop-shadow-lg">{scene.title}</h2>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '120px' }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="h-1.5 bg-gradient-to-r from-accent-blue to-accent-purple rounded-full mx-auto shadow-lg"
                />
              </motion.div>

              {/* Characters Display */}
              <div className="flex flex-col sm:flex-row items-center sm:items-end justify-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 mb-6 sm:mb-8 md:mb-10 min-h-[250px] sm:min-h-[300px] md:min-h-[350px] relative z-10">
                <AnimatePresence>
                  {scene.characters.map((character, index) => {
                    const isSpeaking = dialogue?.characterId === character.id;
                    const position = getCharacterPosition(character.position);

                    return (
                      <motion.div
                        key={character.id}
                        initial={{ opacity: 0, y: 50, scale: 0.8 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: isSpeaking ? 1.15 : 1,
                        }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ delay: index * 0.2, type: 'spring', stiffness: 100 }}
                        className="flex flex-col items-center relative"
                        style={{ alignSelf: position === 'flex-end' ? 'flex-end' : position === 'center' ? 'center' : 'flex-start' }}
                      >
                        {/* Speaking Glow Effect */}
                        {isSpeaking && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1.2 }}
                            transition={{ duration: 0.5 }}
                            className="absolute -inset-4 bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 rounded-full blur-xl -z-10"
                          />
                        )}
                        
                        {/* Character Avatar */}
                        <motion.div
                          animate={{
                            y: isSpeaking ? [-8, 8, -8] : 0,
                            rotate: isSpeaking ? [-3, 3, -3] : 0,
                          }}
                          transition={{
                            duration: 2.5,
                            repeat: isSpeaking ? Infinity : 0,
                            ease: 'easeInOut',
                          }}
                          className={`mb-4 drop-shadow-2xl relative w-[120px] h-[160px] sm:w-[150px] sm:h-[200px] md:w-[180px] md:h-[240px] ${
                            isSpeaking ? 'filter brightness-110 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]' : ''
                          }`}
                        >
                          {character.id === 'archaeologist' && (
                            <FemaleScientist emotion={character.emotion} className="w-full h-full" />
                          )}
                          {character.id === 'assistant' && (
                            <MaleProfessional emotion={character.emotion} className="w-full h-full" />
                          )}
                          {character.id === 'professor' && (
                            <MaleProfessor emotion={character.emotion} className="w-full h-full" />
                          )}
                          {!['archaeologist', 'assistant', 'professor'].includes(character.id) && (
                            <div className="text-8xl md:text-9xl">{character.avatar}</div>
                          )}
                        </motion.div>
                        
                        {/* Character Name */}
                        <motion.div
                          animate={{
                            scale: isSpeaking ? 1.05 : 1,
                            y: isSpeaking ? -2 : 0,
                          }}
                          transition={{ duration: 0.3 }}
                          className={`px-5 py-2.5 rounded-xl border-2 transition-all ${
                            isSpeaking
                              ? 'bg-gradient-to-r from-accent-blue to-accent-purple text-white font-bold border-accent-purple shadow-lg shadow-accent-blue/50'
                              : 'bg-dark-300 text-white font-semibold border-dark-500'
                          }`}
                        >
                          <div className="text-base md:text-lg">{character.name}</div>
                        </motion.div>
                        
                        {/* Emotion Indicator */}
                        {isSpeaking && (
                          <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            transition={{ type: 'spring', delay: 0.2 }}
                            className="mt-3 text-4xl"
                          >
                            {getCharacterEmotion(character.emotion)}
                          </motion.div>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Dialogue Box */}
              {dialogue && (
                <motion.div
                  key={currentDialogue}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4, type: 'spring' }}
                  className="mb-8 relative z-10"
                >
                  <div className="bg-gradient-to-br from-dark-300 to-dark-400 border-2 border-dark-500 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/5 to-accent-purple/5 pointer-events-none" />
                    
                    <div className="flex items-start gap-5 relative z-10">
                      <motion.div 
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-5xl flex-shrink-0"
                      >
                        {getCharacterEmotion(
                          scene.characters.find((c) => c.id === dialogue.characterId)?.emotion || 'happy'
                        )}
                      </motion.div>
                      <div className="flex-1">
                        <motion.div 
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          className="text-accent-blue font-bold text-lg md:text-xl mb-3 flex items-center gap-2"
                        >
                          <div className="w-2 h-2 bg-accent-blue rounded-full animate-pulse" />
                          {scene.characters.find((c) => c.id === dialogue.characterId)?.name}
                        </motion.div>
                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          className="text-white text-lg md:text-xl leading-relaxed font-medium"
                        >
                          {dialogue.text}
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Brahmi Character Display */}
              {scene.brahmiChar && (
                <motion.div
                  initial={{ scale: 0, rotate: -180, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
                  className="text-center mb-8 relative z-10"
                >
                  <div className="bg-gradient-to-br from-dark-300 to-dark-400 rounded-2xl p-8 md:p-10 border-2 border-accent-blue shadow-xl relative overflow-hidden">
                    {/* Animated glow effect */}
                    <motion.div
                      animate={{
                        opacity: [0.3, 0.6, 0.3],
                        scale: [1, 1.05, 1],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-r from-accent-blue/20 to-accent-purple/20 blur-2xl"
                    />
                    <div className="relative z-10">
                      <motion.div 
                        animate={{ 
                          scale: [1, 1.1, 1],
                          filter: ['brightness(1)', 'brightness(1.2)', 'brightness(1)']
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-8xl md:text-9xl font-bold text-accent-blue mb-4 font-serif drop-shadow-[0_0_30px_rgba(59,130,246,0.5)]"
                      >
                        {scene.brahmiChar}
                      </motion.div>
                      <div className="text-white/90 text-base font-semibold tracking-wide">ब्राह्मी अक्षर</div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Next Dialogue Button */}
              {!showActions && !showQuiz && dialogue && (
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(59, 130, 246, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNextDialogue}
                  className="w-full px-4 sm:px-6 md:px-8 py-3 sm:py-4 md:py-5 bg-gradient-to-r from-accent-blue to-accent-purple text-white font-bold rounded-lg sm:rounded-xl text-base sm:text-lg md:text-xl shadow-xl flex items-center justify-center gap-2 sm:gap-3 hover:shadow-2xl transition-all relative overflow-hidden z-10 min-h-[48px]"
                >
                  {/* Animated background */}
                  <motion.div
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <Play className="w-6 h-6 relative z-10" />
                  <span className="relative z-10">
                    {currentDialogue < scene.dialogue.length - 1 ? 'अगला संवाद' : 'आगे बढ़ें'}
                  </span>
                </motion.button>
              )}

              {/* Quiz Section */}
              {showQuiz && currentQuiz && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 p-6 bg-dark-300 rounded-2xl border border-accent-blue shadow-lg"
                >
                  <h3 className="text-2xl font-bold text-white mb-4 text-center flex items-center justify-center gap-2">
                    <BookOpen className="w-6 h-6 text-accent-blue" />
                    अध्याय प्रश्न
                  </h3>
                  
                  {currentQuiz.brahmiChar && (
                    <div className="text-center mb-4">
                      <div className="text-6xl font-bold text-accent-blue font-serif mb-2">
                        {currentQuiz.brahmiChar}
                      </div>
                    </div>
                  )}

                  <p className="text-white text-xl mb-6 text-center font-semibold">{currentQuiz.question}</p>

                  <div className="space-y-3 mb-6">
                    {currentQuiz.options.map((option, index) => {
                      const isSelected = selectedAnswer === index;
                      const isCorrect = index === currentQuiz.correctAnswer;
                      const showCorrect = quizAnswered && isCorrect;
                      const showIncorrect = quizAnswered && isSelected && !isCorrect;

                      return (
                        <motion.button
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          whileHover={!quizAnswered ? { scale: 1.02, x: 10 } : {}}
                          whileTap={!quizAnswered ? { scale: 0.98 } : {}}
                          onClick={() => handleQuizAnswer(index, currentQuiz.correctAnswer)}
                          disabled={quizAnswered}
                          className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                            showCorrect
                              ? 'bg-dark-400 border-accent-blue shadow-lg'
                              : showIncorrect
                              ? 'bg-red-900/30 border-red-500'
                              : isSelected
                              ? 'bg-dark-400 border-accent-blue shadow-lg'
                              : 'bg-dark-300 border-dark-500 hover:border-accent-blue hover:bg-dark-400'
                          } disabled:cursor-not-allowed`}
                        >
                          <div className="flex items-center gap-4">
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                                showCorrect
                                  ? 'bg-accent-blue text-white'
                                  : showIncorrect
                                  ? 'bg-red-500 text-white'
                                  : isSelected
                                  ? 'bg-accent-blue text-white'
                                  : 'bg-dark-400 text-white'
                              }`}
                            >
                              {String.fromCharCode(65 + index)}
                            </div>
                            <span className="text-white font-semibold flex-1">{option}</span>
                            {showCorrect && (
                              <motion.div
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                              >
                                <CheckCircle className="w-6 h-6 text-accent-blue" />
                              </motion.div>
                            )}
                            {showIncorrect && (
                              <motion.div
                                initial={{ scale: 0, rotate: 180 }}
                                animate={{ scale: 1, rotate: 0 }}
                              >
                                <XCircle className="w-6 h-6 text-red-400" />
                              </motion.div>
                            )}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  {quizAnswered && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className={`p-4 rounded-xl mb-4 ${
                        selectedAnswer === currentQuiz.correctAnswer
                          ? 'bg-dark-400 border-2 border-accent-blue'
                          : 'bg-dark-400 border-2 border-dark-500'
                      }`}
                    >
                      <div className={`font-bold mb-2 flex items-center gap-2 ${
                        selectedAnswer === currentQuiz.correctAnswer ? 'text-accent-blue' : 'text-white/80'
                      }`}>
                        {selectedAnswer === currentQuiz.correctAnswer ? (
                          <>
                            <CheckCircle className="w-5 h-5 text-accent-blue" />
                            सही!
                          </>
                        ) : (
                          'व्याख्या:'
                        )}
                      </div>
                      <div className="text-white/90">{currentQuiz.explanation}</div>
                    </motion.div>
                  )}

                  {quizAnswered && (
                    <motion.button
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleQuizContinue}
                      className="w-full px-8 py-4 bg-gradient-to-r from-accent-blue to-accent-purple text-white font-bold rounded-xl text-lg shadow-lg hover:shadow-xl transition-shadow"
                    >
                      आगे बढ़ें →
                    </motion.button>
                  )}
                </motion.div>
              )}

              {/* Actions */}
              {showActions && scene.actions && scene.actions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 mt-6"
                >
                  <h3 className="text-xl font-bold text-white mb-4 text-center">आप क्या करना चाहेंगे?</h3>
                  {scene.actions.map((action, index) => (
                    <motion.button
                      key={action.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, x: 10 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAction(action.nextScene)}
                      className="w-full text-left p-6 rounded-xl border-2 border-dark-500 bg-dark-300 hover:bg-dark-400 hover:border-accent-blue transition-all shadow-md hover:shadow-lg"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple flex items-center justify-center font-bold text-white text-lg shadow-md">
                          {index + 1}
                        </div>
                        <span className="text-white font-semibold text-lg flex-1">{action.text}</span>
                        {action.brahmiChar && (
                          <div className="text-4xl font-serif text-accent-blue">{action.brahmiChar}</div>
                        )}
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}

              {/* End Screen */}
              {scene.isEnd && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 text-center p-8 bg-dark-300 rounded-2xl border-2 border-accent-blue shadow-lg"
                >
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="mb-4"
                  >
                    <Star className="w-20 h-20 text-accent-blue mx-auto fill-accent-blue" />
                  </motion.div>
                  <h3 className="text-4xl font-bold text-white mb-4">कहानी पूर्ण!</h3>
                  <p className="text-white/80 text-xl mb-6 font-medium">
                    आपने ब्राह्मी लिपि की एक अद्भुत यात्रा पूरी की!
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleRestart}
                    className="px-8 py-4 bg-gradient-to-r from-accent-blue to-accent-purple text-white font-bold rounded-xl text-lg shadow-lg hover:shadow-xl transition-shadow inline-flex items-center gap-2"
                  >
                    <RotateCcw className="w-5 h-5" />
                    फिर से खेलें
                  </motion.button>
                </motion.div>
              )}
            </motion.div>
          </CardSpotlight>

        {/* Progress Bar */}
        <div className="bg-dark-200 border-2 border-dark-400 rounded-full h-5 overflow-hidden shadow-lg relative">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(currentScene / storyScenes.length) * 100}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-accent-blue via-accent-purple to-accent-blue shadow-lg relative overflow-hidden"
          >
            {/* Animated shine effect */}
            <motion.div
              animate={{
                x: ['-100%', '200%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
          </motion.div>
          {/* Progress text */}
          <div className="absolute inset-0 flex items-center justify-center text-white/60 text-xs font-semibold">
            {Math.round((currentScene / storyScenes.length) * 100)}%
          </div>
        </div>
      </div>
    </div>
  );
}

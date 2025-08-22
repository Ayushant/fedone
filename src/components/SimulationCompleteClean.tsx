import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  Star, 
  Clock, 
  ArrowRight, 
  RotateCcw, 
  Edit3, 
  Save, 
  X, 
  TrendingUp, 
  Award, 
  Target, 
  Users,
  Zap,
  Crown,
  Medal,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Brain,
  Lightbulb,
  TrendingDown
} from 'lucide-react';
import { SimulationSession, Decision } from '../types';
import { decisionsData } from '../data/decisions';
import { calculateScoreStatistics, ScoreStatistics } from '../lib/scoring';
import { useAuth } from '../contexts/AuthContext';

interface SimulationCompleteProps {
  session: SimulationSession;
  decisions: Decision[];
  onBackToDashboard: () => void;
}

export const SimulationCompleteClean: React.FC<SimulationCompleteProps> = ({
  session,
  decisions,
  onBackToDashboard
}) => {
  const { user } = useAuth();
  const [scoreStats, setScoreStats] = useState<ScoreStatistics | null>(null);
  const [instructorScore, setInstructorScore] = useState<number>(0);
  const [isEditingInstructorScore, setIsEditingInstructorScore] = useState(false);
  const [tempInstructorScore, setTempInstructorScore] = useState<string>('0');
  const [showDecisionBreakdown, setShowDecisionBreakdown] = useState(false);
  const [animationStep, setAnimationStep] = useState(0);

  useEffect(() => {
    const stats = calculateScoreStatistics(session, decisions, instructorScore);
    setScoreStats(stats);
  }, [session, decisions, instructorScore]);

  useEffect(() => {
    // Stagger animations for visual impact
    const timer = setInterval(() => {
      setAnimationStep(prev => prev + 1);
    }, 500);

    return () => clearInterval(timer);
  }, []);

  const handleEditInstructorScore = () => {
    setTempInstructorScore(instructorScore.toString());
    setIsEditingInstructorScore(true);
  };

  const handleSaveInstructorScore = () => {
    const newScore = parseFloat(tempInstructorScore) || 0;
    setInstructorScore(newScore);
    setIsEditingInstructorScore(false);
  };

  const handleCancelEdit = () => {
    setTempInstructorScore(instructorScore.toString());
    setIsEditingInstructorScore(false);
  };

  if (!scoreStats) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="glass-panel p-8">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-white text-xl">Processing your results...</span>
          </div>
        </div>
      </div>
    );
  }

  const maxScore = scoreStats.totalScore;
  const scorePercentage = (scoreStats.yourScore / maxScore) * 100;
  
  const getPerformanceLevel = (percentage: number) => {
    if (percentage >= 90) return { 
      level: 'Legendary', 
      color: 'text-yellow-400', 
      bg: 'bg-gradient-to-r from-yellow-400/20 to-orange-500/20',
      icon: Crown,
      description: 'Outstanding strategic mastery'
    };
    if (percentage >= 80) return { 
      level: 'Master', 
      color: 'text-blue-400', 
      bg: 'bg-gradient-to-r from-blue-400/20 to-purple-500/20',
      icon: Medal,
      description: 'Excellent decision-making skills'
    };
    if (percentage >= 70) return { 
      level: 'Expert', 
      color: 'text-green-400', 
      bg: 'bg-gradient-to-r from-green-400/20 to-blue-500/20',
      icon: Target,
      description: 'Strong strategic thinking'
    };
    if (percentage >= 60) return { 
      level: 'Proficient', 
      color: 'text-orange-400', 
      bg: 'bg-gradient-to-r from-orange-400/20 to-red-500/20',
      icon: TrendingUp,
      description: 'Good business acumen'
    };
    return { 
      level: 'Developing', 
      color: 'text-red-400', 
      bg: 'bg-gradient-to-r from-red-400/20 to-pink-500/20',
      icon: TrendingDown,
      description: 'Room for improvement'
    };
  };

  const performance = getPerformanceLevel(scorePercentage);
  const totalTime = decisions.reduce((sum, d) => sum + d.time_taken_seconds, 0);
  const PerformanceIcon = performance.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        
        {/* Floating particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight,
              opacity: 0
            }}
            animate={{ 
              y: [0, -100, 0],
              opacity: [0, 1, 0]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto relative z-10"
      >
        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              duration: 1, 
              delay: 0.5,
              type: "spring",
              stiffness: 100
            }}
            className="relative mx-auto mb-8 w-32 h-32"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
              <Trophy className="w-16 h-16 text-black" />
            </div>
            <div className="absolute -inset-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full blur opacity-30 animate-pulse"></div>
          </motion.div>
          
          <motion.h1 
            className="text-5xl font-black text-white mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            Mission Complete!
          </motion.h1>
          
          <motion.p 
            className="text-xl text-white/80 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            Congratulations on completing the Mars Inc. Area Manager Strategic Simulation
          </motion.p>
        </motion.div>

        {/* Main Score Display */}
        <motion.div 
          className="premium-card text-center mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <motion.div 
            className="score-display mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              delay: 1.5,
              type: "spring",
              stiffness: 100,
              damping: 15
            }}
          >
            {scoreStats.yourScore}
          </motion.div>
          
          <motion.div 
            className="text-2xl text-white/70 mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            out of {maxScore} points ({scorePercentage.toFixed(1)}%)
          </motion.div>
          
          <motion.div 
            className={`inline-flex items-center gap-4 px-8 py-4 rounded-2xl ${performance.bg} ${performance.color} font-bold text-xl border border-current/20`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2 }}
          >
            <PerformanceIcon className="w-8 h-8" />
            <div>
              <div className="text-2xl">{performance.level}</div>
              <div className="text-sm opacity-80">{performance.description}</div>
            </div>
            <Sparkles className="w-6 h-6" />
          </motion.div>
        </motion.div>

        {/* Comprehensive Statistics Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
        >
          {/* Your Score */}
          <motion.div
            className="stat-card"
            initial={{ opacity: 0, rotateY: -15 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ delay: 2.3 }}
          >
            <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 mb-4 inline-block">
              <Trophy className="w-8 h-8 text-blue-400" />
            </div>
            <div className="text-3xl font-black text-white mb-2">
              {scoreStats.yourScore}
            </div>
            <div className="text-blue-400 font-bold text-lg mb-1">Your Score</div>
            <div className="text-white/60">
              {scorePercentage.toFixed(1)}% of total possible
            </div>
          </motion.div>

          {/* Your Percentile */}
          <motion.div
            className="stat-card"
            initial={{ opacity: 0, rotateY: -15 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ delay: 2.4 }}
          >
            <div className="p-4 rounded-2xl bg-gradient-to-br from-green-500/20 to-blue-500/20 mb-4 inline-block">
              <TrendingUp className="w-8 h-8 text-green-400" />
            </div>
            <div className="text-3xl font-black text-white mb-2">
              {scoreStats.yourPercentile}th
            </div>
            <div className="text-green-400 font-bold text-lg mb-1">Percentile Rank</div>
            <div className="text-white/60">
              Better than {scoreStats.yourPercentile}% of participants
            </div>
          </motion.div>

          {/* Median Score */}
          <motion.div
            className="stat-card"
            initial={{ opacity: 0, rotateY: -15 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ delay: 2.5 }}
          >
            <div className="p-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 mb-4 inline-block">
              <Users className="w-8 h-8 text-purple-400" />
            </div>
            <div className="text-3xl font-black text-white mb-2">
              {scoreStats.medianScore.toFixed(1)}
            </div>
            <div className="text-purple-400 font-bold text-lg mb-1">Median Score</div>
            <div className="text-white/60">
              Middle score of all participants
            </div>
          </motion.div>

          {/* Highest Score */}
          <motion.div
            className="stat-card"
            initial={{ opacity: 0, rotateY: -15 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ delay: 2.6 }}
          >
            <div className="p-4 rounded-2xl bg-gradient-to-br from-yellow-500/20 to-orange-500/20 mb-4 inline-block">
              <Crown className="w-8 h-8 text-yellow-400" />
            </div>
            <div className="text-3xl font-black text-white mb-2">
              {scoreStats.highestScore}
            </div>
            <div className="text-yellow-400 font-bold text-lg mb-1">Highest Score</div>
            <div className="text-white/60">
              Best performance achieved
            </div>
          </motion.div>

          {/* Instructor Score */}
          <motion.div
            className={`stat-card relative ${
              !isEditingInstructorScore ? 'hover:scale-105 hover:shadow-2xl border-2 border-dashed border-orange-400/30 hover:border-orange-400/70 cursor-pointer' : ''
            }`}
            initial={{ opacity: 0, rotateY: -15 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ delay: 2.7 }}
          >
            <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-500/20 mb-4 inline-block">
              <Star className="w-8 h-8 text-orange-400" />
            </div>
            <div className="text-3xl font-black text-white mb-2 relative z-30">
              {isEditingInstructorScore ? (
                <div className="flex flex-col items-center gap-3 relative z-40">
                  <input
                    type="number"
                    value={tempInstructorScore}
                    onChange={(e) => setTempInstructorScore(e.target.value)}
                    className="w-24 px-3 py-2 text-center bg-white/10 border-2 border-orange-400/50 rounded-lg text-white text-xl font-bold focus:border-orange-400 focus:outline-none relative z-50"
                    min="0"
                    max={maxScore}
                    step="0.1"
                    autoFocus
                  />
                  <div className="flex gap-2 relative z-50">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Save button clicked!');
                        handleSaveInstructorScore();
                      }}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-1 text-sm font-bold relative z-50 cursor-pointer"
                      type="button"
                    >
                      <Save className="w-4 h-4" />
                      Save
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        console.log('Cancel button clicked!');
                        handleCancelEdit();
                      }}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-1 text-sm font-bold relative z-50 cursor-pointer"
                      type="button"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3">
                  <span className="text-3xl font-black">{instructorScore}</span>
                  <button
                    onClick={() => {
                      console.log('Edit button clicked!'); // Debug log
                      handleEditInstructorScore();
                    }}
                    className="ml-2 p-3 text-orange-400 hover:bg-orange-400/20 hover:text-orange-300 rounded-lg transition-all duration-200 cursor-pointer border-2 border-transparent hover:border-orange-400/50 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-slate-900 relative z-30"
                    title="Click to edit instructor score"
                    type="button"
                  >
                    <Edit3 className="w-6 h-6" />
                  </button>
                </div>
              )}
            </div>
            <div className="text-orange-400 font-bold text-lg mb-1">Instructor Score</div>
            <div className="text-white/60">
              {isEditingInstructorScore ? 'Edit the score above' : 'Click the edit icon or anywhere on this card to edit'}
            </div>
            
            {/* Alternative click area for editing - only show when NOT editing */}
            {!isEditingInstructorScore && (
              <div 
                className="absolute inset-0 cursor-pointer hover:bg-orange-400/10 rounded-2xl transition-colors z-5"
                onClick={(e) => {
                  e.stopPropagation();
                  console.log('Card clicked!'); // Debug log
                  handleEditInstructorScore();
                }}
                title="Click anywhere on this card to edit instructor score"
              />
            )}
          </motion.div>

          {/* Total Time */}
          <motion.div
            className="stat-card"
            initial={{ opacity: 0, rotateY: -15 }}
            animate={{ opacity: 1, rotateY: 0 }}
            transition={{ delay: 2.8 }}
          >
            <div className="p-4 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 mb-4 inline-block">
              <Clock className="w-8 h-8 text-indigo-400" />
            </div>
            <div className="text-3xl font-black text-white mb-2">
              {Math.floor(totalTime / 60)}m {totalTime % 60}s
            </div>
            <div className="text-indigo-400 font-bold text-lg mb-1">Total Time</div>
            <div className="text-white/60">
              Avg: {Math.round(totalTime / decisions.length)}s per decision
            </div>
          </motion.div>
        </motion.div>

        {/* Final Score Summary */}
        <motion.div
          className="premium-card text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3 }}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <Zap className="w-8 h-8 text-yellow-400" />
            <h3 className="text-2xl font-bold text-white">Final Mission Score</h3>
            <Zap className="w-8 h-8 text-yellow-400" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-black text-blue-400 mb-2">
                {scoreStats.yourScore}
              </div>
              <div className="text-white/70 font-medium">Student Performance</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-orange-400 mb-2">
                {instructorScore}
              </div>
              <div className="text-white/70 font-medium">Instructor Evaluation</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text mb-2">
                {scoreStats.yourScore + instructorScore}
              </div>
              <div className="text-white/70 font-medium">Total Score</div>
            </div>
          </div>
        </motion.div>

        {/* Decision Breakdown Toggle */}
        <motion.div
          className="premium-card mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2 }}
        >
          <div 
            className="flex items-center justify-between cursor-pointer group"
            onClick={() => setShowDecisionBreakdown(!showDecisionBreakdown)}
          >
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-green-500/20 to-blue-500/20">
                <Brain className="w-8 h-8 text-green-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Decision Analysis</h2>
                <p className="text-white/70">Detailed breakdown of your strategic choices</p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: showDecisionBreakdown ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-8 h-8 text-white/70 group-hover:text-white" />
            </motion.div>
          </div>

          <AnimatePresence>
            {showDecisionBreakdown && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-8 space-y-6 overflow-hidden"
              >
                {decisions.map((decision, index) => {
                  const decisionData = decisionsData[index];
                  const selectedOption = decisionData.options.find(opt => opt.id === decision.selected_option);
                  
                  return (
                    <motion.div
                      key={decision.id}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass-panel p-6"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center text-white font-bold text-lg">
                            {decision.decision_number}
                          </div>
                          <div>
                            <h3 className="font-bold text-white text-xl mb-2">
                              Decision {decision.decision_number}: Strategic Challenge
                            </h3>
                            <p className="text-white/70 mb-2">
                              <span className="font-medium">Selected:</span> Option {decision.selected_option.toUpperCase()} - {selectedOption?.text}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-black text-yellow-400 mb-1">
                            {decision.score} pts
                          </div>
                          <div className="text-white/60 flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            {Math.floor(decision.time_taken_seconds / 60)}m {decision.time_taken_seconds % 60}s
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-blue-500/10 rounded-xl p-4 border border-blue-500/20">
                          <div className="flex items-center gap-2 mb-3">
                            <Lightbulb className="w-5 h-5 text-blue-400" />
                            <p className="text-blue-400 font-bold">Strategic Insight</p>
                          </div>
                          <p className="text-white/80 text-sm leading-relaxed">{selectedOption?.reasoning}</p>
                        </div>

                        {decision.rationale && (
                          <div className="bg-green-500/10 rounded-xl p-4 border border-green-500/20">
                            <div className="flex items-center gap-2 mb-3">
                              <Brain className="w-5 h-5 text-green-400" />
                              <p className="text-green-400 font-bold">Your Reasoning</p>
                            </div>
                            <p className="text-white/80 text-sm leading-relaxed">{decision.rationale}</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          className="flex flex-col sm:flex-row gap-6 justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.5 }}
        >
          <motion.button
            onClick={onBackToDashboard}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="btn-gaming flex items-center justify-center gap-3 px-12 py-6 text-xl neon-glow"
          >
            <ArrowRight className="w-6 h-6" />
            Return to Command Center
          </motion.button>
          
          <motion.button
            onClick={() => window.location.reload()}
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-gray-600 to-gray-700 text-white px-12 py-6 rounded-xl font-bold text-xl hover:from-gray-500 hover:to-gray-600 transition-all duration-300 flex items-center justify-center gap-3 border border-gray-500/30"
          >
            <RotateCcw className="w-6 h-6" />
            Retry Mission
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

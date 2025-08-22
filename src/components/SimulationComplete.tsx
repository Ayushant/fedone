
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Clock, ArrowRight, RotateCcw, Edit3, Save, X, TrendingUp, Award, Target, Users } from 'lucide-react';
import { SimulationSession, Decision } from '../types';
import { decisionsData } from '../data/decisions';
import { calculateScoreStatistics, ScoreStatistics } from '../lib/scoring';
import { useAuth } from '../contexts/AuthContext';

interface SimulationCompleteProps {
  session: SimulationSession;
  decisions: Decision[];
  onBackToDashboard: () => void;
}

export const SimulationComplete: React.FC<SimulationCompleteProps> = ({
  session,
  decisions,
  onBackToDashboard
}) => {
  const { user } = useAuth();
  const [scoreStats, setScoreStats] = useState<ScoreStatistics | null>(null);
  const [instructorScore, setInstructorScore] = useState<number>(0);
  const [isEditingInstructorScore, setIsEditingInstructorScore] = useState(false);
  const [tempInstructorScore, setTempInstructorScore] = useState<string>('0');

  useEffect(() => {
    const stats = calculateScoreStatistics(session, decisions, instructorScore);
    setScoreStats(stats);
  }, [session, decisions, instructorScore]);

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
    return <div>Loading...</div>;
  }

  const maxScore = scoreStats.totalScore;
  const scorePercentage = (scoreStats.yourScore / maxScore) * 100;
  
  const getPerformanceLevel = (percentage: number) => {
    if (percentage >= 90) return { level: 'Outstanding', color: 'text-green-600', bg: 'bg-green-100' };
    if (percentage >= 80) return { level: 'Excellent', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (percentage >= 70) return { level: 'Good', color: 'text-orange-600', bg: 'bg-orange-100' };
    if (percentage >= 60) return { level: 'Satisfactory', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { level: 'Needs Improvement', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const performance = getPerformanceLevel(scorePercentage);
  const totalTime = decisions.reduce((sum, d) => sum + d.time_taken_seconds, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-orange-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <Trophy className="w-10 h-10 text-white" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Simulation Complete!
          </h1>
          <p className="text-gray-600">
            Congratulations on completing the Mars Inc. Area Manager simulation
          </p>
        </div>

        {/* Score Card */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="text-center mb-6">
            <div className="text-6xl font-bold text-orange-600 mb-2">
              {scoreStats.yourScore}
            </div>
            <div className="text-gray-600 mb-4">
              out of {maxScore} points ({scorePercentage.toFixed(1)}%)
            </div>
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${performance.bg} ${performance.color} font-semibold`}>
              <Star className="w-5 h-5" />
              {performance.level}
            </div>
          </div>

          {/* Comprehensive Score Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {/* Your Score */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6 text-center"
            >
              <Trophy className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-blue-900 mb-1">
                {scoreStats.yourScore}
              </div>
              <div className="text-blue-700 font-medium">Your Score</div>
              <div className="text-sm text-blue-600 mt-1">
                {scorePercentage.toFixed(1)}% of total
              </div>
            </motion.div>

            {/* Your Percentile */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6 text-center"
            >
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-green-900 mb-1">
                {scoreStats.yourPercentile}th
              </div>
              <div className="text-green-700 font-medium">Your Percentile</div>
              <div className="text-sm text-green-600 mt-1">
                Better than {scoreStats.yourPercentile}% of participants
              </div>
            </motion.div>

            {/* Median Score */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 text-center"
            >
              <Users className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-purple-900 mb-1">
                {scoreStats.medianScore.toFixed(1)}
              </div>
              <div className="text-purple-700 font-medium">Median Score</div>
              <div className="text-sm text-purple-600 mt-1">
                Middle score of all participants
              </div>
            </motion.div>

            {/* Highest Score */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-6 text-center"
            >
              <Award className="w-8 h-8 text-yellow-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-yellow-900 mb-1">
                {scoreStats.highestScore}
              </div>
              <div className="text-yellow-700 font-medium">Highest Score</div>
              <div className="text-sm text-yellow-600 mt-1">
                Best performance achieved
              </div>
            </motion.div>

            {/* Lowest Score */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-6 text-center"
            >
              <Target className="w-8 h-8 text-red-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-red-900 mb-1">
                {scoreStats.lowestScore}
              </div>
              <div className="text-red-700 font-medium">Lowest Score</div>
              <div className="text-sm text-red-600 mt-1">
                Minimum score achieved
              </div>
            </motion.div>

            {/* Instructor Score */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className={`bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6 text-center relative z-10 transition-all duration-200 ${
                !isEditingInstructorScore ? 'hover:shadow-lg hover:scale-105 border-2 border-dashed border-orange-300 hover:border-orange-500' : ''
              }`}
            >
              <div className="flex items-center justify-center mb-3">
                <Star className="w-8 h-8 text-orange-600" />
              </div>
              <div className="text-2xl font-bold text-orange-900 mb-1 relative z-30">
                {isEditingInstructorScore ? (
                  <div className="flex flex-col items-center gap-3 relative z-40">
                    <input
                      type="number"
                      value={tempInstructorScore}
                      onChange={(e) => setTempInstructorScore(e.target.value)}
                      className="w-24 px-3 py-2 text-center border-2 border-orange-300 rounded-lg text-xl font-bold focus:border-orange-500 focus:outline-none relative z-50"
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
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-1 text-sm font-medium relative z-50 cursor-pointer"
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
                        className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-1 text-sm font-medium relative z-50 cursor-pointer"
                        type="button"
                      >
                        <X className="w-4 h-4" />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-2xl font-bold">{instructorScore}</span>
                    <button
                      onClick={() => {
                        console.log('Edit button clicked!'); // Debug log
                        handleEditInstructorScore();
                      }}
                      className="ml-2 p-3 text-orange-600 hover:bg-orange-200 hover:text-orange-800 rounded-lg transition-all duration-200 cursor-pointer border-2 border-transparent hover:border-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 relative z-30"
                      title="Click to edit instructor score"
                      type="button"
                    >
                      <Edit3 className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
              <div className="text-orange-700 font-medium">Instructor Score</div>
              <div className="text-sm text-orange-600 mt-1">
                {isEditingInstructorScore ? 'Edit the score above' : 'Click the edit icon or double-click the score to edit'}
              </div>
              
              {/* Alternative click area for editing - only show when NOT editing */}
              {!isEditingInstructorScore && (
                <div 
                  className="absolute inset-0 cursor-pointer hover:bg-orange-100/50 rounded-lg transition-colors z-5"
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log('Card clicked!'); // Debug log
                    handleEditInstructorScore();
                  }}
                  title="Click anywhere on this card to edit instructor score"
                />
              )}
            </motion.div>
          </div>

          {/* Total Score Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 text-center mb-8"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Final Score Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {scoreStats.yourScore}
                </div>
                <div className="text-sm text-gray-600">Student Score</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">
                  {instructorScore}
                </div>
                <div className="text-sm text-gray-600">Instructor Score</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  {scoreStats.yourScore + instructorScore}
                </div>
                <div className="text-sm text-gray-600">Total Score</div>
              </div>
            </div>
          </motion.div>

          {/* Stats - keeping original stats but updated */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {Math.floor(totalTime / 60)}m {totalTime % 60}s
              </div>
              <div className="text-gray-600">Total Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {decisions.length}/8
              </div>
              <div className="text-gray-600">Decisions Made</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900 mb-1">
                {Math.round(decisions.reduce((sum, d) => sum + d.time_taken_seconds, 0) / decisions.length)}s
              </div>
              <div className="text-gray-600">Avg. Decision Time</div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Performance Score</span>
              <span>{scorePercentage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${scorePercentage}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="bg-orange-600 h-3 rounded-full"
              />
            </div>
          </div>
        </div>

        {/* Decision Breakdown */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Decision Breakdown</h2>
          <div className="space-y-6">
            {decisions.map((decision, index) => {
              const decisionData = decisionsData[index];
              const selectedOption = decisionData.options.find(opt => opt.id === decision.selected_option);
              
              return (
                <motion.div
                  key={decision.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.2 }}
                  className="border border-gray-200 rounded-lg p-6"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        Decision {decision.decision_number}: {decisionData.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Selected: Option {decision.selected_option.toUpperCase()} - {selectedOption?.text}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-orange-600">
                        {decision.score} pts
                      </div>
                      <div className="text-sm text-gray-600 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {Math.floor(decision.time_taken_seconds / 60)}m {decision.time_taken_seconds % 60}s
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-700 font-medium mb-2">Strategic Insight:</p>
                    <p className="text-sm text-gray-600">{selectedOption?.reasoning}</p>
                  </div>

                  {decision.rationale && (
                    <div className="mt-4 bg-blue-50 rounded-lg p-4">
                      <p className="text-sm text-blue-700 font-medium mb-2">Your Rationale:</p>
                      <p className="text-sm text-blue-600">{decision.rationale}</p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            onClick={onBackToDashboard}
            className="bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center gap-2"
          >
            <ArrowRight className="w-5 h-5" />
            Back to Dashboard
          </motion.button>
          
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7 }}
            onClick={() => window.location.reload()}
            className="bg-gray-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-gray-700 transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

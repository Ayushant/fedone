import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer } from './Timer';
import { 
  ChevronRight, 
  Award, 
  Calendar, 
  ChevronUp, 
  ChevronDown, 
  AlertTriangle, 
  Zap,
  Target,
  Clock,
  TrendingUp,
  Brain,
  Lightbulb
} from 'lucide-react';
import { DecisionData } from '../types';
import { constraints, decisionSpecificConstraints } from '../data/decisions';

interface DecisionScreenProps {
  decision: DecisionData;
  onDecisionMade: (option: string, rationale: string, timeTaken: number) => void;
}

interface PriorityOptionProps {
  option: any;
  selectedOption: string;
  onSelectOption: (id: string) => void;
  index: number;
  priority: number;
  onMovePriority: (optionId: string, direction: 'up' | 'down') => void;
  totalOptions: number;
}

const PriorityOption: React.FC<PriorityOptionProps> = ({
  option,
  selectedOption,
  onSelectOption,
  index,
  priority,
  onMovePriority,
  totalOptions,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50, rotateY: -15 }}
      animate={{ opacity: 1, x: 0, rotateY: 0 }}
      transition={{ 
        delay: index * 0.15,
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      className={`option-card ${selectedOption === option.id ? 'selected' : ''}`}
    >
      <div className="flex items-start gap-4">
        {/* Priority Controls */}
        <div className="flex flex-col gap-1 flex-shrink-0 mt-1">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log('Up button clicked for option:', option.id);
              onMovePriority(option.id, 'up');
            }}
            disabled={priority === 1}
            className={`priority-button p-2 rounded-md transition-all duration-300 border ${
              priority === 1 
                ? 'bg-white/5 text-white/30 cursor-not-allowed border-white/10' 
                : 'bg-white/10 hover:bg-blue-500/30 text-white/70 hover:text-white border-white/20 hover:border-blue-500/50'
            }`}
            title="Move up in priority"
            type="button"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
          <div className="bg-gradient-to-br from-purple-500 to-blue-600 text-white rounded-md w-8 h-6 flex items-center justify-center text-xs font-bold border border-purple-400/30">
            {priority}
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              console.log('Down button clicked for option:', option.id);
              onMovePriority(option.id, 'down');
            }}
            disabled={priority === totalOptions}
            className={`priority-button p-2 rounded-md transition-all duration-300 border ${
              priority === totalOptions
                ? 'bg-white/5 text-white/30 cursor-not-allowed border-white/10' 
                : 'bg-white/10 hover:bg-blue-500/30 text-white/70 hover:text-white border-white/20 hover:border-blue-500/50'
            }`}
            title="Move down in priority"
            type="button"
          >
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
        
        <label className="flex items-start gap-4 cursor-pointer flex-1">
          <div className="relative mt-2">
            <input
              type="radio"
              name="decision"
              value={option.id}
              checked={selectedOption === option.id}
              onChange={(e) => onSelectOption(e.target.value)}
              className="sr-only"
            />
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 hover:scale-110 ${
              selectedOption === option.id 
                ? 'border-yellow-400 bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg shadow-yellow-400/50' 
                : 'border-white/30 bg-white/10 hover:border-white/50 hover:bg-white/20'
            }`}>
              {selectedOption === option.id && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-3 h-3 rounded-full bg-white"
                />
              )}
            </div>
          </div>
          
          <div className="flex-1">
            <div className="font-bold text-white mb-3 text-lg leading-tight">
              <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-black text-sm mr-3 transition-all duration-300 ${
                selectedOption === option.id
                  ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-black shadow-lg'
                  : 'bg-white/20 text-white/80'
              }`}>
                {option.id.toUpperCase()}
              </span>
              {option.text}
            </div>
            <div className="text-white/70 leading-relaxed">
              {option.description}
            </div>
          </div>
        </label>
      </div>
      
      {/* Priority Badge */}
      <div className="absolute -top-2 -right-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
          {priority}
        </div>
      </div>
    </motion.div>
  );
};

export const DecisionScreenClean: React.FC<DecisionScreenProps> = ({
  decision,
  onDecisionMade
}) => {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [rationale, setRationale] = useState('');
  const [startTime] = useState(Date.now());
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [options, setOptions] = useState(decision.options);
  const [showConstraints, setShowConstraints] = useState(true);
  const [showStrategicOptions, setShowStrategicOptions] = useState(false);

  useEffect(() => {
    setOptions(decision.options);
    // Reset view state when decision changes
    setShowStrategicOptions(false);
    setShowConstraints(true);
    setSelectedOption('');
    setRationale('');
  }, [decision.options, decision.number]);

  const handleMovePriority = (optionId: string, direction: 'up' | 'down') => {
    console.log('handleMovePriority called:', { optionId, direction });
    setOptions((currentOptions) => {
      const currentIndex = currentOptions.findIndex(opt => opt.id === optionId);
      console.log('Current index:', currentIndex, 'of', currentOptions.length);
      
      if (currentIndex === -1) {
        console.log('Option not found');
        return currentOptions;
      }

      const newOptions = [...currentOptions];
      
      if (direction === 'up' && currentIndex > 0) {
        console.log('Moving up: swapping', currentIndex, 'with', currentIndex - 1);
        // Swap with the previous item
        [newOptions[currentIndex], newOptions[currentIndex - 1]] = 
        [newOptions[currentIndex - 1], newOptions[currentIndex]];
      } else if (direction === 'down' && currentIndex < newOptions.length - 1) {
        console.log('Moving down: swapping', currentIndex, 'with', currentIndex + 1);
        // Swap with the next item
        [newOptions[currentIndex], newOptions[currentIndex + 1]] = 
        [newOptions[currentIndex + 1], newOptions[currentIndex]];
      } else {
        console.log('No movement possible');
      }
      
      console.log('New options order:', newOptions.map(opt => opt.id));
      return newOptions;
    });
  };

  const handleSubmit = () => {
    if (!selectedOption) return;
    
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    
    const preferenceOrder = options.map((option, index) => 
      `${index + 1}. ${option.text}`
    ).join('; ');
    
    const enhancedRationale = rationale 
      ? `${rationale}\n\nPreference Order: ${preferenceOrder}`
      : `Preference Order: ${preferenceOrder}`;
    
    onDecisionMade(selectedOption, enhancedRationale, timeTaken);
  };

  const handleTimeUp = () => {
    setIsTimerActive(false);
    if (selectedOption) {
      handleSubmit();
    } else {
      const timeTaken = Math.floor((Date.now() - startTime) / 1000);
      onDecisionMade(options[0].id, rationale, timeTaken);
    }
  };

  const handleStrategicDecisionClick = () => {
    setShowStrategicOptions(!showStrategicOptions);
    if (!showStrategicOptions) {
      setShowConstraints(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="max-w-5xl mx-auto relative z-10"
      >
        <div className="premium-card">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <motion.div 
              className="flex items-center gap-6"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="relative">
                <div className="bg-gradient-to-br from-purple-600 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl blur opacity-30 animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-3xl font-black text-white mb-2">
                  Decision Challenge {decision.number}
                  <span className="text-lg font-normal text-white/60 ml-2">of 8</span>
                </h1>
                <div className="flex items-center gap-4 text-white/70">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">Day {decision.day}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    <span className="font-medium">Strategic Decision</span>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <Timer
                duration={decision.timeLimit}
                onTimeUp={handleTimeUp}
                isActive={isTimerActive}
              />
            </motion.div>
          </div>

          {/* Progress Section */}
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-white/70" />
                <span className="text-white/70 font-medium">Mission Progress</span>
              </div>
              <span className="text-white/70 font-medium">{decision.number}/8 challenges</span>
            </div>
            <div className="progress-gaming h-3">
              <motion.div 
                className="progress-gaming-fill h-full"
                initial={{ width: 0 }}
                animate={{ width: `${(decision.number / 8) * 100}%` }}
                transition={{ duration: 1, delay: 0.8 }}
              />
            </div>
          </motion.div>

          {/* Strategic Business Decision */}
          {!showStrategicOptions && (
            <motion.div 
              className="mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ delay: 1 }}
            >
              <div 
                className="constraint-panel p-6 cursor-pointer group"
                onClick={handleStrategicDecisionClick}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
                        Strategic Business Decision
                      </h3>
                      <p className="text-white/70">
                        Click to view strategic options
                      </p>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: showStrategicOptions ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronRight className="w-6 h-6 text-white/70 group-hover:text-white" />
                  </motion.div>
                </div>
                
                {/* Decision Content - Always Visible */}
                <div className="mt-6 pt-6 border-t border-white/20">
                  <h2 className="text-2xl font-bold mb-4 text-white leading-tight">
                    {decision.title || "Strategic Business Decision"}
                  </h2>
                  <p className="text-white/80 leading-relaxed text-lg">
                    {decision.description}
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Mission Constraints & Intel */}
          {!showStrategicOptions && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: 1.2 }}
              className="mb-8 constraint-panel p-6"
            >
            <div 
              className="flex items-center justify-between cursor-pointer group"
              onClick={() => setShowConstraints(!showConstraints)}
            >
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-red-500 to-orange-600">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Mission Constraints & Intel
                  </h3>
                  <p className="text-white/70">
                    Critical information that affects your decision
                  </p>
                </div>
                <span className="bg-red-500/20 text-red-300 text-sm font-bold px-3 py-1 rounded-full">
                  {decisionSpecificConstraints[decision.number] ? decisionSpecificConstraints[decision.number].length : constraints.length} rules
                </span>
              </div>
              <motion.div
                animate={{ rotate: showConstraints ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown className="w-6 h-6 text-white/70 group-hover:text-white" />
              </motion.div>
            </div>
            
            <AnimatePresence>
              {showConstraints && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="mt-6 overflow-hidden"
                >
                  {/* Decision-Specific Constraints */}
                  {decisionSpecificConstraints[decision.number] && (
                    <div>
                      <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-3">
                        <span className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl w-8 h-8 flex items-center justify-center text-sm font-black">
                          {decision.number}
                        </span>
                        Mission-Specific Intelligence
                      </h4>
                      <div className="grid gap-4">
                        {decisionSpecificConstraints[decision.number].map((constraint, index) => (
                          <motion.div
                            key={`specific-${index}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-4 p-4 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-xl border border-orange-500/20"
                          >
                            <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mt-0.5 flex-shrink-0">
                              {index + 1}
                            </div>
                            <p className="text-white/90 leading-relaxed">
                              {constraint}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* General Constraints - only show if no decision-specific constraints */}
                  {!decisionSpecificConstraints[decision.number] && (
                    <div>
                      <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-3">
                        <span className="bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl w-8 h-8 flex items-center justify-center text-sm font-black">
                          G
                        </span>
                        General Mission Parameters
                      </h4>
                      <div className="grid gap-4">
                        {constraints.map((constraint, index) => (
                          <motion.div
                            key={`general-${index}`}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-start gap-4 p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-xl border border-purple-500/20"
                          >
                            <div className="bg-gradient-to-br from-purple-500 to-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mt-0.5 flex-shrink-0">
                              {index + 1}
                            </div>
                            <p className="text-white/90 leading-relaxed">
                              {constraint}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
          )}

          {/* Strategic Options - Show as full screen when Strategic Business Decision is clicked */}
          <AnimatePresence>
            {showStrategicOptions && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="mb-8"
              >
                {/* Back Button */}
                <div className="mb-6">
                  <button
                    onClick={handleStrategicDecisionClick}
                    className="flex items-center gap-3 text-white/70 hover:text-white font-medium transition-colors glass-panel px-4 py-2 rounded-xl"
                  >
                    <ChevronRight className="w-5 h-5 rotate-180" />
                    Back to Strategic Business Decision
                  </button>
                </div>

                <div className="constraint-panel p-8 border-2 border-green-500/30 shadow-2xl">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="p-4 rounded-xl bg-gradient-to-br from-green-500 to-blue-500">
                      <Target className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        Strategic Options
                      </h3>
                      <p className="text-white/70 text-lg">
                        Use the ↑ ↓ arrows to arrange by priority, then select your final choice
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid gap-6">
                    {options.map((option, index) => (
                      <PriorityOption
                        key={option.id}
                        option={option}
                        selectedOption={selectedOption}
                        onSelectOption={setSelectedOption}
                        index={index}
                        priority={index + 1}
                        onMovePriority={handleMovePriority}
                        totalOptions={options.length}
                      />
                    ))}
                  </div>

                  {/* Preference Summary */}
                  <motion.div 
                    className="mt-8 glass-panel p-6"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.6 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Lightbulb className="w-6 h-6 text-yellow-400" />
                      <h3 className="text-lg font-bold text-white">Your Strategic Ranking:</h3>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {options.map((option, index) => (
                        <motion.div
                          key={option.id}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1.8 + index * 0.1 }}
                          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                            selectedOption === option.id
                              ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold'
                              : 'bg-white/10 text-white/80'
                          }`}
                        >
                          <span className="font-black text-sm">{index + 1}.</span>
                          <span className="font-medium">{option.text}</span>
                          {selectedOption === option.id && (
                            <Zap className="w-4 h-4 ml-1" />
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Rationale Section */}
                  <motion.div 
                    className="mt-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.8 }}
                  >
                    <label className="block text-lg font-bold text-white mb-4">
                      Strategic Reasoning (Optional)
                    </label>
                    <div className="relative">
                      <textarea
                        value={rationale}
                        onChange={(e) => setRationale(e.target.value.slice(0, 500))}
                        placeholder="Explain your strategic thinking, decision rationale, and why you arranged the options in this order..."
                        className="w-full p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none text-white placeholder-white/50 text-lg leading-relaxed"
                        rows={4}
                      />
                      <div className="absolute bottom-4 right-4 text-sm text-white/50">
                        {rationale.length}/500
                      </div>
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2 }}
                    className="mt-8"
                  >
                    <motion.button
                      onClick={handleSubmit}
                      disabled={!selectedOption}
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className={`btn-gaming w-full py-6 px-8 text-xl font-black disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 ${
                        selectedOption 
                          ? 'neon-glow shadow-2xl' 
                          : 'opacity-50'
                      }`}
                    >
                      <span className="flex items-center justify-center gap-3">
                        Execute Decision
                        <ChevronRight className="w-7 h-7" />
                      </span>
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

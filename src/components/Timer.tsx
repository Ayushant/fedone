
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, AlertTriangle, Zap, Timer as TimerIcon } from 'lucide-react';

interface TimerProps {
  duration: number; // in seconds
  onTimeUp: () => void;
  isActive: boolean;
  showProgress?: boolean;
}

export const Timer: React.FC<TimerProps> = ({ duration, onTimeUp, isActive, showProgress = false }) => {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          onTimeUp();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, onTimeUp]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgressPercentage = () => {
    return ((duration - timeLeft) / duration) * 100;
  };

  const isWarning = timeLeft < 300; // 5 minutes
  const isCritical = timeLeft < 120; // 2 minutes

  return (
    <motion.div 
      className="space-y-3"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div 
        className={`timer-gaming relative overflow-hidden ${isCritical ? 'warning' : ''}`}
        animate={isCritical ? { 
          boxShadow: [
            '0 8px 25px rgba(255, 87, 108, 0.3)',
            '0 8px 35px rgba(255, 87, 108, 0.7)',
            '0 8px 25px rgba(255, 87, 108, 0.3)'
          ]
        } : {}}
        transition={{ duration: 1, repeat: isCritical ? Infinity : 0 }}
      >
        <div className="flex items-center gap-3">
          <motion.div
            animate={isCritical ? { rotate: [0, 15, -15, 0] } : {}}
            transition={{ duration: 0.5, repeat: isCritical ? Infinity : 0 }}
          >
            {isCritical ? (
              <AlertTriangle className="w-6 h-6" />
            ) : isWarning ? (
              <Zap className="w-6 h-6" />
            ) : (
              <TimerIcon className="w-6 h-6" />
            )}
          </motion.div>
          
          <div className="flex flex-col">
            <motion.span 
              className="text-2xl font-black tracking-wider"
              key={timeLeft} // This will trigger animation on every second
              initial={{ scale: 1.1, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {formatTime(timeLeft)}
            </motion.span>
            <span className="text-xs opacity-80 uppercase tracking-wide">
              {isCritical ? 'CRITICAL' : isWarning ? 'HURRY UP' : 'TIME LEFT'}
            </span>
          </div>
        </div>

        {/* Animated background for critical state */}
        <AnimatePresence>
          {isCritical && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-orange-500/20"
              style={{
                background: 'linear-gradient(45deg, rgba(255,0,0,0.1), rgba(255,165,0,0.1), rgba(255,0,0,0.1))',
                backgroundSize: '400% 400%',
                animation: 'gradient-shift 2s ease infinite'
              }}
            />
          )}
        </AnimatePresence>
      </motion.div>
      
      {showProgress && (
        <div className="progress-gaming h-2">
          <motion.div 
            className={`progress-gaming-fill h-full ${
              isCritical ? 'bg-gradient-to-r from-red-500 to-orange-600' : 
              isWarning ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : ''
            }`}
            initial={{ width: 0 }}
            animate={{ width: `${getProgressPercentage()}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      )}

      <style jsx>{`
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </motion.div>
  );
};

// Quiz Timer Component (20 minutes)
export const QuizTimer: React.FC<{ onTimeUp: () => void; isActive: boolean }> = ({ onTimeUp, isActive }) => {
  const QUIZ_DURATION = 20 * 60; // 20 minutes in seconds
  
  return (
    <Timer 
      duration={QUIZ_DURATION} 
      onTimeUp={onTimeUp} 
      isActive={isActive}
      showProgress={true}
    />
  );
};

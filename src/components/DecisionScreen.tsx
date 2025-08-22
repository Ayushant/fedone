
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer } from './Timer';
import { ChevronRight, Award, Calendar, GripVertical, Move, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { DecisionData } from '../types';
import { constraints, decisionSpecificConstraints } from '../data/decisions';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  defaultDropAnimationSideEffects,
  DropAnimation,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface DecisionScreenProps {
  decision: DecisionData;
  onDecisionMade: (option: string, rationale: string, timeTaken: number) => void;
}

interface SortableOptionProps {
  option: any;
  selectedOption: string;
  onSelectOption: (id: string) => void;
  index: number;
}

interface DragOverlayOptionProps {
  option: any;
  selectedOption: string;
}

const DragOverlayOption: React.FC<DragOverlayOptionProps> = ({
  option,
  selectedOption,
}) => {
  return (
    <div className={`flex items-start gap-4 p-6 border-2 rounded-xl bg-white shadow-2xl transform rotate-3 scale-105 ${
      selectedOption === option.id 
        ? 'border-orange-600 bg-orange-50' 
        : 'border-orange-500'
    }`}>
      <div className="p-2 rounded-lg bg-orange-100 text-orange-600 flex-shrink-0 mt-1">
        <GripVertical className="w-5 h-5" />
      </div>
      <div className="flex items-start gap-4 cursor-pointer flex-1">
        <input
          type="radio"
          name="decision"
          value={option.id}
          checked={selectedOption === option.id}
          readOnly
          className="mt-2 w-4 h-4 text-orange-600 focus:ring-orange-500 pointer-events-none"
        />
        <div className="flex-1">
          <div className="font-semibold text-gray-800 mb-2 text-lg">
            Option {option.id.toUpperCase()}: {option.text}
          </div>
          <div className="text-gray-600">
            {option.description}
          </div>
        </div>
      </div>
    </div>
  );
};

const SortableOption: React.FC<SortableOptionProps> = ({
  option,
  selectedOption,
  onSelectOption,
  index,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: option.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: isDragging ? 'none' : transition,
    zIndex: isDragging ? 1000 : 'auto',
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`flex items-start gap-4 p-6 border-2 rounded-xl transition-all duration-200 ${
        selectedOption === option.id 
          ? 'border-orange-600 bg-orange-50' 
          : 'border-gray-200 hover:border-orange-300 hover:bg-orange-25'
      } ${
        isDragging 
          ? 'opacity-50 shadow-none border-dashed border-gray-300' 
          : 'hover:shadow-md'
      }`}
    >
      <div
        {...attributes}
        {...listeners}
        className={`cursor-grab active:cursor-grabbing p-2 rounded-lg flex-shrink-0 mt-1 transition-all duration-200 ${
          isDragging 
            ? 'text-orange-600 bg-orange-100 shadow-sm' 
            : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
        }`}
        title="Drag to reorder"
      >
        <GripVertical className="w-5 h-5" />
      </div>
      <label className="flex items-start gap-4 cursor-pointer flex-1">
        <input
          type="radio"
          name="decision"
          value={option.id}
          checked={selectedOption === option.id}
          onChange={(e) => onSelectOption(e.target.value)}
          className="mt-2 w-4 h-4 text-orange-600 focus:ring-orange-500"
        />
        <div className="flex-1">
          <div className="font-semibold text-gray-800 mb-2 text-lg">
            Option {option.id.toUpperCase()}: {option.text}
          </div>
          <div className="text-gray-600">
            {option.description}
          </div>
        </div>
      </label>
    </motion.div>
  );
};

export const DecisionScreen: React.FC<DecisionScreenProps> = ({
  decision,
  onDecisionMade
}) => {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [rationale, setRationale] = useState('');
  const [startTime] = useState(Date.now());
  const [isTimerActive, setIsTimerActive] = useState(true);
  const [options, setOptions] = useState(decision.options);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showConstraints, setShowConstraints] = useState(true);
  const [showStrategicOptions, setShowStrategicOptions] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    setOptions(decision.options);
    // Reset view state when decision changes
    setShowStrategicOptions(false);
    setShowConstraints(true);
    setSelectedOption('');
    setRationale('');
  }, [decision.options, decision.number]);

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setOptions((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over?.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
    
    setActiveId(null);
  };

  const dropAnimation: DropAnimation = {
    sideEffects: defaultDropAnimationSideEffects({
      styles: {
        active: {
          opacity: '0.5',
        },
      },
    }),
  };

  const handleSubmit = () => {
    if (!selectedOption) return;
    
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    
    // Include preference order in rationale if provided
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
      // Auto-select first option if no selection made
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
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-4">
              <div className="bg-orange-600 w-12 h-12 rounded-lg flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  Decision {decision.number} of 8
                </h1>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="w-4 h-4" />
                  Day {decision.day}
                </div>
              </div>
            </div>
            <Timer
              duration={decision.timeLimit}
              onTimeUp={handleTimeUp}
              isActive={isTimerActive}
            />
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progress</span>
              <span>{decision.number}/8 decisions</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-orange-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(decision.number / 8) * 100}%` }}
              />
            </div>
          </div>

          {/* Strategic Business Decision */}
          {!showStrategicOptions && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-6"
            >
              <div 
                className="flex items-center justify-between cursor-pointer group"
                onClick={handleStrategicDecisionClick}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-blue-800 group-hover:text-blue-900 transition-colors">
                      Strategic Business Decision
                    </h3>
                    <p className="text-sm text-blue-600">
                      Click to view strategic options
                    </p>
                  </div>
                </div>
                <motion.div
                  animate={{ rotate: showStrategicOptions ? 90 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronRight className="w-6 h-6 text-blue-600 group-hover:text-blue-800" />
                </motion.div>
              </div>
              
              {/* Decision Content - Always Visible */}
              <div className="mt-4 pt-4 border-t border-blue-200">
                <h2 className="text-xl font-semibold mb-4 text-gray-700">
                  {decision.title || "Strategic Business Decision"}
                </h2>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {decision.description}
                </p>
              </div>
            </motion.div>
          )}

          {/* Mission Constraints & Intel - Always Visible */}
          {!showStrategicOptions && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8 bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-6"
            >
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => setShowConstraints(!showConstraints)}
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-red-600" />
                <h3 className="text-lg font-semibold text-red-800">
                  Mission Constraints & Intel
                </h3>
                <span className="bg-red-100 text-red-800 text-xs font-medium px-2 py-1 rounded-full">
                  {decisionSpecificConstraints[decision.number] ? decisionSpecificConstraints[decision.number].length : constraints.length} rules
                </span>
              </div>
              {showConstraints ? (
                <ChevronUp className="w-5 h-5 text-red-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-red-600" />
              )}
            </div>
            
            <AnimatePresence>
              {showConstraints && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 overflow-hidden"
                >
                <p className="text-sm text-red-700 mb-4 font-medium">
                  Consider these critical constraints when making your decision:
                </p>
                
                {/* General Constraints - only show if no decision-specific constraints */}
                {!decisionSpecificConstraints[decision.number] && (
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-red-800 mb-3 flex items-center gap-2">
                      <span className="bg-red-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">G</span>
                      General Constraints
                    </h4>
                    <div className="grid gap-3">
                      {constraints.map((constraint, index) => (
                        <motion.div
                          key={`general-${index}`}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-start gap-3 p-3 bg-white rounded-lg border border-red-100"
                        >
                          <div className="bg-red-100 text-red-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mt-0.5 flex-shrink-0">
                            {index + 1}
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed">
                            {constraint}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Decision-Specific Constraints */}
                {decisionSpecificConstraints[decision.number] && (
                  <div>
                    <h4 className="text-sm font-semibold text-orange-800 mb-3 flex items-center gap-2">
                      <span className="bg-orange-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">{decision.number}</span>
                      Decision {decision.number} Specific Constraints
                    </h4>
                    <div className="grid gap-3">
                      {decisionSpecificConstraints[decision.number].map((constraint, index) => (
                        <motion.div
                          key={`specific-${index}`}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="flex items-start gap-3 p-3 bg-orange-25 rounded-lg border border-orange-200"
                        >
                          <div className="bg-orange-100 text-orange-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mt-0.5 flex-shrink-0">
                            {index + 1}
                          </div>
                          <p className="text-sm text-gray-700 leading-relaxed">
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
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="mb-6"
              >
                {/* Back Button */}
                <div className="mb-4">
                  <button
                    onClick={handleStrategicDecisionClick}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 rotate-180" />
                    Back to Strategic Business Decision
                  </button>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-300 rounded-xl p-8 shadow-lg">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-green-800">
                        Strategic Options
                      </h3>
                      <p className="text-green-600">
                        {activeId 
                          ? 'Drop to reorder your preferences' 
                          : 'Drag and drop to arrange options by your preference (most preferred at top)'
                        }
                      </p>
                    </div>
                  </div>
                  
                  <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                  >
                    <SortableContext
                      items={options.map(option => option.id)}
                      strategy={verticalListSortingStrategy}
                    >
                      <div className={`grid gap-4 transition-all duration-200 ${
                        activeId ? 'bg-orange-25 p-4 rounded-lg border-2 border-dashed border-orange-300' : ''
                      }`}>
                        {options.map((option, index) => (
                          <SortableOption
                            key={option.id}
                            option={option}
                            selectedOption={selectedOption}
                            onSelectOption={setSelectedOption}
                            index={index}
                          />
                        ))}
                      </div>
                    </SortableContext>
                    
                    <DragOverlay dropAnimation={dropAnimation}>
                      {activeId ? (
                        <DragOverlayOption
                          option={options.find(option => option.id === activeId)}
                          selectedOption={selectedOption}
                        />
                      ) : null}
                    </DragOverlay>
                  </DndContext>

                  {/* Preference Summary */}
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h3 className="text-sm font-medium text-blue-800 mb-2">Your Current Preference Order:</h3>
                    <div className="flex flex-wrap gap-2">
                      {options.map((option, index) => (
                        <div
                          key={option.id}
                          className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs"
                        >
                          <span className="font-medium">{index + 1}.</span>
                          <span>{option.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Rationale */}
                  <div className="mt-6">
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Decision Rationale (Optional)
                    </label>
                    <textarea
                      value={rationale}
                      onChange={(e) => setRationale(e.target.value.slice(0, 500))}
                      placeholder="Explain your strategic thinking, why you arranged the options in this order, and rationale for your final decision..."
                      className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                      rows={4}
                    />
                    <div className="text-xs text-gray-500 mt-2">
                      {rationale.length}/500 characters
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    onClick={handleSubmit}
                    disabled={!selectedOption}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-orange-600 text-white py-4 px-6 rounded-lg font-semibold hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 text-lg mt-6"
                  >
                    Submit Decision
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

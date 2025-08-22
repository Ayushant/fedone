import React from 'react';
import { motion } from 'framer-motion';
import { GripVertical } from 'lucide-react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface DraggableOptionProps {
  option: any;
  selectedOption: string;
  onSelectOption: (id: string) => void;
  index: number;
}

export const DraggableOption: React.FC<DraggableOptionProps> = ({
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
    isSorting,
  } = useSortable({ 
    id: option.id,
    disabled: false,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition || undefined,
    zIndex: isDragging ? 1000 : 1,
  };

  React.useEffect(() => {
    if (isDragging) {
      console.log('🎯 Dragging option:', option.id);
    }
  }, [isDragging, option.id]);

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      initial={{ opacity: 0, x: -50, rotateY: -15 }}
      animate={{ 
        opacity: isDragging ? 0.5 : 1, 
        x: 0, 
        rotateY: 0,
        scale: isDragging ? 1.05 : 1
      }}
      transition={{ 
        delay: index * 0.15,
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      className={`
        relative bg-gradient-to-br from-white/10 to-white/5 
        backdrop-blur-lg border-2 rounded-2xl p-6 
        transition-all duration-300 cursor-default
        ${selectedOption === option.id 
          ? 'border-yellow-400 bg-gradient-to-br from-yellow-400/20 to-orange-500/20 shadow-lg shadow-yellow-400/30' 
          : 'border-white/20 hover:border-purple-400/50'
        }
        ${isDragging ? 'shadow-2xl shadow-purple-500/50 border-purple-400' : ''}
        ${isSorting ? 'pointer-events-none' : ''}
      `}
      data-testid={`option-${option.id}`}
    >
      <div className="flex items-start gap-4">
        {/* Drag Handle */}
        <div
          {...attributes}
          {...listeners}
          className={`
            flex-shrink-0 p-3 rounded-xl border-2 border-dashed
            transition-all duration-200 cursor-grab active:cursor-grabbing
            hover:scale-110 active:scale-95 select-none
            ${isDragging 
              ? 'bg-purple-500 border-purple-300 text-white shadow-lg' 
              : 'bg-white/10 border-white/30 text-white/70 hover:bg-purple-500/20 hover:border-purple-400 hover:text-white'
            }
          `}
          style={{ 
            touchAction: 'none',
            userSelect: 'none',
            WebkitUserSelect: 'none',
            MozUserSelect: 'none',
            msUserSelect: 'none',
          }}
          onMouseDown={(e) => {
            console.log('🖱️ Mouse down on drag handle:', option.id);
            e.preventDefault();
            e.stopPropagation();
          }}
          onPointerDown={(e) => {
            console.log('👆 Pointer down on drag handle:', option.id);
          }}
          onDragStart={(e) => {
            console.log('🚀 Drag start:', option.id);
            e.preventDefault();
          }}
          role="button"
          tabIndex={0}
          aria-label={`Drag to reorder option ${option.text}`}
          title="Click and drag to reorder"
        >
          <GripVertical className="w-5 h-5" />
        </div>
        
        {/* Option Content */}
        <div className="flex-1" style={{ pointerEvents: 'auto' }}>
          <label 
            className="flex items-start gap-4 cursor-pointer"
            onClick={(e) => {
              if (!isDragging && !isSorting) {
                onSelectOption(option.id);
              }
            }}
          >
            <div className="relative mt-2">
              <input
                type="radio"
                name="decision"
                value={option.id}
                checked={selectedOption === option.id}
                onChange={(e) => {
                  if (!isDragging && !isSorting) {
                    onSelectOption(e.target.value);
                  }
                }}
                className="sr-only"
                disabled={isDragging || isSorting}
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
      </div>
      
      {/* Rank Badge */}
      <div className="absolute -top-2 -right-2">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
          {index + 1}
        </div>
      </div>
    </motion.div>
  );
};

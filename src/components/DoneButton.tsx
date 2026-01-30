import { useState } from 'react';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { isToday } from 'date-fns';

interface DoneButtonProps {
  onDone: () => void;
  lastDone: Date | null;
}

export function DoneButton({ onDone, lastDone }: DoneButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showCheck, setShowCheck] = useState(false);
  
  // Check if already done today
  const isDoneToday = lastDone ? isToday(lastDone) : false;

  const handleClick = () => {
    if (isAnimating || isDoneToday) return;
    
    setIsAnimating(true);
    setShowCheck(true);
    
    // Haptic feedback simulation
    if (navigator.vibrate) {
      navigator.vibrate(50);
    }

    setTimeout(() => {
      onDone();
    }, 300);

    setTimeout(() => {
      setIsAnimating(false);
      setShowCheck(false);
    }, 800);
  };

  return (
    <button
      onClick={handleClick}
      disabled={isAnimating || isDoneToday}
      className={cn(
        'relative w-full py-5 rounded-2xl font-bold text-xl',
        'shadow-lg transition-all duration-200',
        isDoneToday 
          ? 'bg-status-fresh/20 text-status-fresh cursor-not-allowed'
          : 'bg-accent text-accent-foreground hover:shadow-xl hover:brightness-105 active:scale-95',
        'disabled:cursor-not-allowed',
        isAnimating && 'animate-pulse-success'
      )}
    >
      <span className={cn(
        'flex items-center justify-center gap-2 transition-opacity duration-200',
        showCheck ? 'opacity-0' : 'opacity-100'
      )}>
        <Check className="w-6 h-6" />
        {isDoneToday ? 'BUGÜN YAPILDI ✓' : 'YAPILDI'}
      </span>

      {showCheck && (
        <span className="absolute inset-0 flex items-center justify-center">
          <svg
            className="w-10 h-10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M5 12l5 5L20 7"
              className="animate-[checkmark_0.4s_ease-out_forwards]"
              style={{
                strokeDasharray: 50,
                strokeDashoffset: 50,
              }}
            />
          </svg>
        </span>
      )}
    </button>
  );
}

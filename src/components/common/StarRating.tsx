import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  value: number;
  onChange?: (rating: number) => void;
  interactive?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLabel?: boolean;
  className?: string;
}

const RATING_LABELS: Record<number, string> = {
  1: 'Not great',
  2: 'Could be better',
  3: 'Good',
  4: 'Very good',
  5: 'Excellent',
};

export const StarRating: React.FC<StarRatingProps> = ({
  value,
  onChange,
  interactive = false,
  size = 'md',
  showLabel = false,
  className = '',
}) => {
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  const activeRating = hoverRating !== null ? hoverRating : value;

  const starSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5 sm:w-6 sm:h-6',
    xl: 'w-7 h-7 xs:w-9 xs:h-9 sm:w-11 sm:h-11 md:w-12 md:h-12',
  };

  const gapSizes = {
    sm: 'gap-0.5',
    md: 'gap-1',
    lg: 'gap-1.5',
    xl: 'gap-1 xs:gap-2 sm:gap-3',
  };

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <div className={`flex items-center justify-center ${gapSizes[size]}`}>
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= activeRating;
          return (
            <button
              key={star}
              type="button"
              disabled={!interactive}
              onClick={() => interactive && onChange && onChange(star)}
              onMouseEnter={() => interactive && setHoverRating(star)}
              onMouseLeave={() => interactive && setHoverRating(null)}
              className={`transition-all duration-200 focus:outline-none flex items-center justify-center ${
                interactive
                  ? 'cursor-pointer transform hover:scale-125 active:scale-95 p-1 rounded-lg hover:bg-white/5'
                  : 'cursor-default'
              }`}
              aria-label={`Rate ${star} out of 5 stars`}
            >
              <Star
                className={`${starSizes[size]} transition-all duration-200 ${
                  isFilled
                    ? 'fill-[#E8500A] text-[#E8500A] drop-shadow-[0_0_10px_rgba(232,80,10,0.5)]'
                    : 'fill-transparent text-gray-700 hover:text-gray-500'
                }`}
              />
            </button>
          );
        })}
      </div>

      {showLabel && activeRating > 0 && (
        <div className="mt-3 text-center animate-fadeIn">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs sm:text-sm font-semibold bg-[#E8500A]/10 text-[#E8500A] border border-[#E8500A]/20">
            {RATING_LABELS[activeRating] || `${activeRating} Stars`}
          </span>
        </div>
      )}
    </div>
  );
};

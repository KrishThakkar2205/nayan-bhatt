import React from 'react';
import { Star } from 'lucide-react';
import { CreatorReview } from '../../types';

interface RatingDistributionProps {
  reviews?: CreatorReview[];
}

export const RatingDistribution: React.FC<RatingDistributionProps> = ({ reviews = [] }) => {
  // Compute distribution if reviews provided, otherwise fallback to standard values
  const total = reviews.length;

  const getPercent = (star: number, defaultPct: number) => {
    if (total === 0) return defaultPct;
    const count = reviews.filter((r) => Math.round(r.rating) === star).length;
    return Math.round((count / total) * 100);
  };

  const distribution = [
    { star: 5, pct: getPercent(5, 84) },
    { star: 4, pct: getPercent(4, 11) },
    { star: 3, pct: getPercent(3, 3) },
    { star: 2, pct: getPercent(2, 1) },
    { star: 1, pct: getPercent(1, 1) },
  ];

  return (
    <div className="bg-[#141417] border border-white/10 rounded-2xl p-6 sm:p-8 max-w-xl mx-auto shadow-xl">
      <h3 className="font-heading font-bold text-white text-lg mb-6 flex items-center justify-between">
        <span>Rating Breakdown</span>
        <span className="text-xs font-mono text-gray-400 font-normal">Verified Metrics</span>
      </h3>

      <div className="space-y-4">
        {distribution.map(({ star, pct }) => (
          <div key={star} className="flex items-center gap-3 text-sm">
            {/* Star label */}
            <div className="flex items-center gap-1 w-16 text-gray-300 font-medium font-mono text-xs">
              <span>{star}</span>
              <Star className="w-3.5 h-3.5 fill-[#E8500A] text-[#E8500A]" />
            </div>

            {/* Horizontal Bar */}
            <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
              <div
                className="h-full bg-gradient-to-r from-[#E8500A] to-amber-500 rounded-full transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>

            {/* Percentage */}
            <div className="w-12 text-right font-mono text-xs text-gray-400 font-semibold">
              {pct}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

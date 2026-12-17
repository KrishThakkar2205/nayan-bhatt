import React from 'react';
import { BadgeCheck, Quote } from 'lucide-react';
import { CreatorReview } from '../../types';
import { StarRating } from '../common/StarRating';
import { FeedbackTag } from '../common/FeedbackTag';

interface ReviewCardProps {
  review: CreatorReview;
  featured?: boolean;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review, featured = false }) => {
  return (
    <div
      className={`group relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl border transition-all duration-300 ${
        featured
          ? 'bg-gradient-to-br from-[#1C1C22] via-[#141418] to-[#16161B] border-[#E8500A]/40 shadow-2xl shadow-[#E8500A]/10 md:col-span-2'
          : 'bg-[#141417]/80 hover:bg-[#1A1A1F] border-white/10 hover:border-white/20 shadow-lg'
      }`}
    >
      {/* Decorative hover line accent */}
      <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#E8500A] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div>
        {/* Top bar: Star rating & Date */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <StarRating value={review.rating} size={featured ? 'lg' : 'md'} />
          <span className="text-xs font-mono text-gray-500">{review.publishedAt || review.createdAt}</span>
        </div>

        {/* Optional quote icon */}
        <div className="mb-3 text-[#E8500A]/30 group-hover:text-[#E8500A]/60 transition-colors">
          <Quote className="w-8 h-8 rotate-180" />
        </div>

        {/* Review text */}
        <p
          className={`text-gray-200 leading-relaxed mb-6 ${
            featured
              ? 'text-lg sm:text-xl font-heading font-medium text-white'
              : 'text-sm sm:text-base font-normal'
          }`}
        >
          "{review.appreciation}"
        </p>

        {/* Tags */}
        {review.tags && review.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {review.tags.map((tag) => (
              <FeedbackTag key={tag} label={tag} variant="dark" />
            ))}
          </div>
        )}
      </div>

      {/* Creator Info Footer */}
      <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E8500A] to-amber-600 flex items-center justify-center font-heading font-bold text-white text-sm shadow-md">
            {review.creatorName.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h4 className="font-heading font-bold text-white text-sm flex items-center gap-1.5">
              <span>{review.creatorName}</span>
            </h4>
            <p className="text-xs text-gray-400">
              {review.creatorCategory} · {review.creatorLocation}
            </p>
          </div>
        </div>

        {/* Verified Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8500A]/10 border border-[#E8500A]/20 text-[#E8500A] text-[11px] font-medium whitespace-nowrap">
          <BadgeCheck className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Verified Creator Experience</span>
          <span className="sm:hidden">Verified</span>
        </div>
      </div>
    </div>
  );
};

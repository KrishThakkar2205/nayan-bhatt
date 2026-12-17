import React from 'react';
import { BadgeCheck, Sparkles } from 'lucide-react';
import { CreatorReview } from '../../types';
import { StarRating } from '../common/StarRating';

interface FeaturedReviewProps {
  review?: CreatorReview;
}

export const FeaturedReview: React.FC<FeaturedReviewProps> = ({ review }) => {
  const defaultQuote = "Good creator experiences should feel this simple.";
  const creatorName = review ? review.creatorName : "Riya Shah";
  const creatorCategory = review ? `${review.creatorCategory} · ${review.creatorLocation}` : "Lifestyle Creator · Ahmedabad";
  const quoteText = review ? review.appreciation : defaultQuote;
  const rating = review ? review.rating : 5;

  return (
    <section className="my-16 relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#18181F] via-[#141418] to-[#1F1612] border border-[#E8500A]/30 p-8 sm:p-12 lg:p-16 shadow-2xl">
      {/* Background glow and running line ambient graphics */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8500A]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Featured Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8500A]/10 border border-[#E8500A]/30 text-[#E8500A] text-xs font-mono font-bold tracking-widest uppercase mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FEATURED CREATOR STORY</span>
        </div>

        {/* Oversized Quote Mark */}
        <div className="font-serif text-7xl sm:text-9xl text-[#E8500A]/20 leading-none select-none font-black -mb-10 sm:-mb-14">
          “
        </div>

        {/* Main Editorial Quote */}
        <h2 className="font-heading font-extrabold text-2xl sm:text-4xl md:text-5xl text-white leading-tight tracking-tight mb-8">
          "{quoteText}"
        </h2>

        {/* Rating */}
        <div className="mb-8">
          <StarRating value={rating} size="lg" />
        </div>

        {/* Creator Info */}
        <div className="flex flex-col sm:flex-row items-center gap-4 border-t border-white/10 pt-6">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#E8500A] to-amber-600 flex items-center justify-center font-heading font-black text-white text-lg shadow-lg">
            {creatorName.slice(0, 2).toUpperCase()}
          </div>
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 font-heading font-bold text-white text-lg">
              <span>{creatorName}</span>
              <BadgeCheck className="w-5 h-5 text-[#E8500A]" />
            </div>
            <div className="text-xs text-gray-400 font-medium">
              {creatorCategory} · <span className="text-[#E8500A]">Verified Creator Link</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

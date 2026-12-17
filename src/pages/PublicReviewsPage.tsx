import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, ArrowRight, Sparkles, MessageSquare, HeartHandshake } from 'lucide-react';
import { useReviews } from '../context/ReviewContext';
import { PublicNavbar } from '../components/public/PublicNavbar';
import { StatCard } from '../components/public/StatCard';
import { ReviewCard } from '../components/public/ReviewCard';
import { FeaturedReview } from '../components/public/FeaturedReview';
import { RatingDistribution } from '../components/public/RatingDistribution';
import { ReviewFilters } from '../components/public/ReviewFilters';
import { FeedbackTag } from '../components/common/FeedbackTag';
import { RunningLineDecoration } from '../components/common/RunningLineDecoration';
import { EmptyState } from '../components/common/EmptyState';
import { PUBLIC_ANONYMIZED_IMPROVEMENTS } from '../data/mockData';

export const PublicReviewsPage: React.FC = () => {
  const { publishedReviews, stats } = useReviews();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Filter published reviews
  const filteredReviews = publishedReviews.filter((rev) => {
    if (selectedTag) {
      if (!rev.tags.includes(selectedTag)) return false;
    }

    if (selectedFilter === '5') return Math.round(rev.rating) === 5;
    if (selectedFilter === '4') return Math.round(rev.rating) === 4;
    if (selectedFilter === '3') return Math.round(rev.rating) === 3;
    if (selectedFilter === 'recent') {
      // Show top 6 most recent
      return true;
    }
    return true;
  });

  const filterCounts = {
    all: publishedReviews.length,
    '5': publishedReviews.filter((r) => Math.round(r.rating) === 5).length,
    '4': publishedReviews.filter((r) => Math.round(r.rating) === 4).length,
    '3': publishedReviews.filter((r) => Math.round(r.rating) === 3).length,
    recent: Math.min(publishedReviews.length, 6),
  };

  const featuredReview = publishedReviews.find((r) => r.isFeatured) || publishedReviews[0];

  const appreciationTags = [
    'Communication',
    'Campaign Clarity',
    'Professionalism',
    'Support',
    'Smooth Collaboration',
    'Timely Payments',
  ];

  return (
    <div className="min-h-screen bg-[#0F0F11] text-gray-100 font-sans selection:bg-[#E8500A] selection:text-white">
      {/* Navbar */}
      <PublicNavbar />

      {/* HERO SECTION */}
      <section className="relative pt-12 sm:pt-20 pb-16 overflow-hidden">
        {/* Background glow and running line SVG decorative backdrop */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-r from-[#E8500A]/15 via-amber-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E8500A]/10 border border-[#E8500A]/30 text-[#E8500A] text-xs font-mono font-bold tracking-widest uppercase mb-6 animate-fadeIn">
            <Sparkles className="w-3.5 h-3.5" />
            <span>REAL EXPERIENCES. HONEST FEEDBACK.</span>
          </div>

          {/* Large Editorial Heading */}
          <h1 className="font-heading font-black text-4xl sm:text-6xl md:text-7xl text-white tracking-tight leading-[1.1] max-w-4xl mx-auto mb-6">
            Creators who worked with us, <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-[#E8500A]">tell the story.</span>
          </h1>

          <p className="text-gray-400 text-base sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
            Hear directly from creators who have collaborated with InfluRunner.
          </p>

          {/* Rating Summary Card */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl bg-[#141417]/90 border border-white/10 shadow-2xl backdrop-blur-md max-w-2xl mx-auto mb-10 text-left">
            <div className="flex items-center gap-3">
              <span className="font-heading font-black text-4xl sm:text-5xl text-white">{stats.averageRating}</span>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-[#E8500A] text-[#E8500A]" />
                  ))}
                </div>
                <span className="text-xs font-mono text-gray-300 font-semibold mt-1">
                  Based on {stats.totalReviews} verified creator experiences
                </span>
              </div>
            </div>
            <div className="sm:border-l sm:border-white/10 sm:pl-6 text-xs text-gray-400 leading-normal flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#E8500A] shrink-0 mt-0.5" />
              <span>
                Every review is collected directly from a creator through a unique InfluRunner review link.
              </span>
            </div>
          </div>

          <RunningLineDecoration variant="horizontal" showLabels={true} className="max-w-4xl mx-auto" />
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-12 border-y border-white/10 bg-[#121215]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              value={`${stats.averageRating}/5`}
              label="Overall Creator Experience"
              sublabel="Average rating across all collaborations"
              icon={<Star className="w-5 h-5 fill-[#E8500A]" />}
            />
            <StatCard
              value={`${stats.totalReviews}+`}
              label="Creator Reviews"
              sublabel="Direct feedback submissions"
              icon={<MessageSquare className="w-5 h-5 text-[#E8500A]" />}
            />
            <StatCard
              value={`${stats.recommendPercentage}%`}
              label="Would Recommend"
              sublabel="Creators rating experience 4+ stars"
              icon={<HeartHandshake className="w-5 h-5 text-[#E8500A]" />}
            />
          </div>
        </div>
      </section>

      {/* FEATURED REVIEW SECTION */}
      {featuredReview && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FeaturedReview review={featuredReview} />
        </div>
      )}

      {/* REVIEWS GRID SECTION */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#E8500A] font-bold tracking-widest uppercase block mb-1">
                COMMUNITY FEEDBACK
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight">
                What creators say about InfluRunner
              </h2>
            </div>
          </div>

          {/* Filter Bar */}
          <ReviewFilters
            currentFilter={selectedFilter}
            onSelectFilter={(f) => {
              setSelectedFilter(f);
              setSelectedTag(null);
            }}
            counts={filterCounts}
          />

          {/* Editorial Grid */}
          {filteredReviews.length === 0 ? (
            <EmptyState
              title="No reviews found"
              description="There are currently no published creator reviews matching this filter selection."
              actionText="Reset Filters"
              onAction={() => {
                setSelectedFilter('all');
                setSelectedTag(null);
              }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReviews.map((review, idx) => (
                <ReviewCard
                  key={review.id}
                  review={review}
                  featured={idx === 0 && selectedFilter === 'all'}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CREATOR FEEDBACK INSIGHTS (TAGS) */}
      <section className="py-16 bg-[#141418]/60 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div>
            <span className="text-xs font-mono text-[#E8500A] font-bold tracking-widest uppercase block mb-1">
              AGGREGATED THEMES
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white">
              What creators appreciate
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {appreciationTags.map((tag) => (
              <FeedbackTag
                key={tag}
                label={tag}
                selected={selectedTag === tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                variant="orange"
              />
            ))}
          </div>
        </div>
      </section>

      {/* IMPROVEMENT & TRANSPARENCY SECTION */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
            <span className="text-xs font-mono text-amber-500 font-bold tracking-widest uppercase">
              TRANSPARENCY & GROWTH
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-5xl text-white">
              We're still learning.
            </h2>
            <p className="text-gray-400 text-base sm:text-lg">
              We ask creators not only what they liked, but also what we can do better.
            </p>
          </div>

          {/* Anonymized Feedback Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
            {PUBLIC_ANONYMIZED_IMPROVEMENTS.slice(0, 3).map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#141417] border border-white/10 text-gray-300 text-sm leading-relaxed relative group hover:border-amber-500/30 transition-all"
              >
                <div className="text-xs font-mono text-amber-500/80 font-semibold mb-3 uppercase tracking-wider">
                  Feedback Area · {item.category}
                </div>
                <p className="italic">"{item.text}"</p>
              </div>
            ))}
          </div>

          <div className="text-center font-heading font-extrabold text-xl sm:text-2xl text-white tracking-wide">
            We listen. We improve. We keep building.
          </div>
        </div>
      </section>

      {/* RATING DISTRIBUTION SECTION */}
      <section className="py-16 bg-[#141418]/40 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RatingDistribution reviews={publishedReviews} />
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="py-24 bg-[#141417] relative overflow-hidden border-t border-white/10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#E8500A]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-8">
          <h2 className="font-heading font-black text-4xl sm:text-6xl text-white tracking-tight">
            Ready to work with brands differently?
          </h2>

          <p className="text-xl sm:text-2xl font-heading font-bold text-[#E8500A]">
            InfluRunner — Where Creators Run The Show.
          </p>

          <RunningLineDecoration variant="horizontal" showLabels={true} className="max-w-xl mx-auto" />

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/reviews"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#E8500A] hover:bg-[#ff5a13] text-white font-extrabold text-base transition-all shadow-xl shadow-[#E8500A]/30 flex items-center justify-center gap-2"
            >
              <span>Explore InfluRunner →</span>
            </Link>

            <Link
              to="/review/IR-8F72KQ"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-extrabold text-base border border-white/10 transition-all flex items-center justify-center gap-2"
            >
              <span>I'm a Creator</span>
              <ArrowRight className="w-5 h-5 text-[#E8500A]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 text-center text-xs text-gray-500 font-mono space-y-2">
        <p>InfluRunner © 2026. All rights reserved.</p>
        <p>Where Creators Run The Show</p>
      </footer>
    </div>
  );
};

import React from 'react';
import { Star, TrendingUp, ThumbsUp, Wrench, BarChart2 } from 'lucide-react';
import { useReviews } from '../../context/ReviewContext';

export const AnalyticsChart: React.FC = () => {
  const { stats, publishedReviews } = useReviews();

  const positiveThemes = [
    { name: 'Communication', count: 48, pct: 88 },
    { name: 'Campaign Clarity', count: 42, pct: 77 },
    { name: 'Timely Payments', count: 39, pct: 71 },
    { name: 'Professionalism', count: 35, pct: 64 },
    { name: 'Support & Guidance', count: 31, pct: 57 },
  ];

  const improvementThemes = [
    { name: 'More Campaign Opportunities', count: 24, pct: 45 },
    { name: 'Faster Brand Feedback Window', count: 18, pct: 33 },
    { name: 'Mobile Deliverable Tracker App', count: 14, pct: 26 },
    { name: 'Long-term Ambassador Deals', count: 11, pct: 20 },
  ];

  // SVG Trend Chart Mock Data
  const trendPoints = [
    { label: 'May', val: 12 },
    { label: 'Jun', val: 18 },
    { label: 'Jul', val: 24 },
    { label: 'Aug', val: 32 },
    { label: 'Sep', val: 41 },
    { label: 'Oct', val: 52 },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-2xl bg-[#141417] border border-white/10 shadow-lg">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2">
            <span>AVERAGE RATING</span>
            <Star className="w-4 h-4 fill-[#E8500A] text-[#E8500A]" />
          </div>
          <div className="font-heading font-black text-4xl text-white mb-1">
            {stats.averageRating} <span className="text-lg font-normal text-gray-400">/ 5</span>
          </div>
          <p className="text-xs text-emerald-400 font-medium flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +0.2 this month
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#141417] border border-white/10 shadow-lg">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2">
            <span>TOTAL REVIEWS</span>
            <BarChart2 className="w-4 h-4 text-[#E8500A]" />
          </div>
          <div className="font-heading font-black text-4xl text-white mb-1">
            {stats.totalReviews}
          </div>
          <p className="text-xs text-gray-400 font-medium">
            {stats.publishedCount} Published · {stats.pendingCount} Pending
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[#141417] border border-white/10 shadow-lg">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2">
            <span>RECOMMEND RATE</span>
            <ThumbsUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="font-heading font-black text-4xl text-white mb-1">
            {stats.recommendPercentage}%
          </div>
          <p className="text-xs text-emerald-400 font-medium">Creators rate 4+ Stars</p>
        </div>

        <div className="p-6 rounded-2xl bg-[#141417] border border-white/10 shadow-lg">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2">
            <span>MODERATION RATE</span>
            <Wrench className="w-4 h-4 text-blue-400" />
          </div>
          <div className="font-heading font-black text-4xl text-white mb-1">
            93%
          </div>
          <p className="text-xs text-gray-400 font-medium">Approved for publication</p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Reviews Over Time Trend */}
        <div className="p-6 rounded-2xl bg-[#141417] border border-white/10 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-heading font-bold text-base text-white">Review Volume Over Time</h3>
                <p className="text-xs text-gray-400">Monthly breakdown of submitted reviews</p>
              </div>
              <span className="text-xs font-mono text-[#E8500A] bg-[#E8500A]/10 px-2.5 py-1 rounded-full border border-[#E8500A]/20">
                Growth Trend
              </span>
            </div>

            {/* SVG Trend Graph */}
            <div className="h-48 w-full relative pt-6">
              <svg className="w-full h-36 overflow-visible" viewBox="0 0 500 120">
                <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#E8500A" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#E8500A" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Filled Area */}
                <path
                  d="M 10,100 Q 100,80 200,60 T 400,20 L 490,10 L 490,110 L 10,110 Z"
                  fill="url(#chartGradient)"
                />

                {/* Line */}
                <path
                  d="M 10,100 Q 100,80 200,60 T 400,20 L 490,10"
                  fill="none"
                  stroke="#E8500A"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Points */}
                {[
                  { x: 10, y: 100 },
                  { x: 100, y: 85 },
                  { x: 200, y: 65 },
                  { x: 300, y: 40 },
                  { x: 400, y: 22 },
                  { x: 490, y: 10 },
                ].map((pt, idx) => (
                  <circle key={idx} cx={pt.x} cy={pt.y} r="4" fill="#FFFFFF" stroke="#E8500A" strokeWidth="2" />
                ))}
              </svg>

              {/* Labels */}
              <div className="flex justify-between text-[11px] font-mono text-gray-500 pt-2 border-t border-white/5">
                {trendPoints.map((pt) => (
                  <span key={pt.label}>{pt.label}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Chart 2: Rating Distribution */}
        <div className="p-6 rounded-2xl bg-[#141417] border border-white/10 shadow-xl">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-heading font-bold text-base text-white">Rating Distribution</h3>
              <p className="text-xs text-gray-400">Proportion of star ratings received</p>
            </div>
            <div className="flex items-center gap-1 font-mono text-xs text-[#E8500A] font-bold">
              <Star className="w-4 h-4 fill-[#E8500A]" />
              <span>4.8 Avg</span>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { star: 5, pct: 84, count: 106 },
              { star: 4, pct: 11, count: 14 },
              { star: 3, pct: 3, count: 4 },
              { star: 2, pct: 1, count: 2 },
              { star: 1, pct: 1, count: 1 },
            ].map(({ star, pct, count }) => (
              <div key={star} className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-gray-300 font-semibold">{star} Stars</span>
                  <span className="text-gray-400">
                    {count} reviews ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#E8500A] to-amber-500 rounded-full"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Themes Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Most Mentioned Positive Themes */}
        <div className="p-6 rounded-2xl bg-[#141417] border border-white/10 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-emerald-400 font-heading font-bold text-base border-b border-white/10 pb-3">
            <ThumbsUp className="w-5 h-5" />
            <span>Most Mentioned Positive Themes</span>
          </div>

          <div className="space-y-3">
            {positiveThemes.map((item) => (
              <div key={item.name} className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-gray-200">{item.name}</span>
                  <span className="font-mono text-gray-400">{item.count} mentions</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500/80 rounded-full"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Mentioned Improvement Areas */}
        <div className="p-6 rounded-2xl bg-[#141417] border border-white/10 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-amber-400 font-heading font-bold text-base border-b border-white/10 pb-3">
            <Wrench className="w-5 h-5" />
            <span>Most Mentioned Improvement Areas</span>
          </div>

          <div className="space-y-3">
            {improvementThemes.map((item) => (
              <div key={item.name} className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-gray-200">{item.name}</span>
                  <span className="font-mono text-gray-400">{item.count} mentions</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500/80 rounded-full"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

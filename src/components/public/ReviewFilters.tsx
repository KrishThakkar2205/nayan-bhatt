import React from 'react';
import { Star, Clock, Layers } from 'lucide-react';

interface ReviewFiltersProps {
  currentFilter: string;
  onSelectFilter: (filter: string) => void;
  counts?: Record<string, number>;
}

export const ReviewFilters: React.FC<ReviewFiltersProps> = ({
  currentFilter,
  onSelectFilter,
  counts = {},
}) => {
  const filterOptions = [
    { id: 'all', label: 'All Reviews', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: '5', label: '5 Star', icon: <Star className="w-3.5 h-3.5 fill-[#E8500A] text-[#E8500A]" /> },
    { id: '4', label: '4 Star', icon: <Star className="w-3.5 h-3.5 fill-[#E8500A] text-[#E8500A]" /> },
    { id: '3', label: '3 Star', icon: <Star className="w-3.5 h-3.5 fill-[#E8500A] text-[#E8500A]" /> },
    { id: 'recent', label: 'Recent', icon: <Clock className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="w-full overflow-x-auto no-scrollbar py-2 my-6">
      <div className="flex items-center gap-2.5 min-w-max">
        {filterOptions.map((opt) => {
          const isSelected = currentFilter === opt.id;
          const count = counts[opt.id];

          return (
            <button
              key={opt.id}
              onClick={() => onSelectFilter(opt.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 select-none ${
                isSelected
                  ? 'bg-[#E8500A] text-white shadow-lg shadow-[#E8500A]/30 scale-105'
                  : 'bg-[#141417] text-gray-400 border border-white/10 hover:border-white/20 hover:text-white hover:bg-[#1A1A20]'
              }`}
            >
              {opt.icon}
              <span>{opt.label}</span>
              {count !== undefined && (
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                    isSelected ? 'bg-black/20 text-white' : 'bg-white/10 text-gray-400'
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

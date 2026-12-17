import React from 'react';

interface FeedbackTagProps {
  label: string;
  count?: number;
  selected?: boolean;
  onClick?: () => void;
  variant?: 'orange' | 'dark' | 'outline';
}

export const FeedbackTag: React.FC<FeedbackTagProps> = ({
  label,
  count,
  selected = false,
  onClick,
  variant = 'dark',
}) => {
  const baseClasses =
    'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer select-none';

  const variants = {
    orange: selected
      ? 'bg-[#E8500A] text-white shadow-md shadow-[#E8500A]/20 scale-105'
      : 'bg-[#E8500A]/10 text-[#E8500A] border border-[#E8500A]/30 hover:bg-[#E8500A]/20',
    dark: selected
      ? 'bg-white text-black font-semibold shadow'
      : 'bg-white/5 text-gray-300 border border-white/10 hover:border-white/20 hover:bg-white/10',
    outline: selected
      ? 'bg-[#E8500A] text-white border-transparent'
      : 'bg-transparent text-gray-400 border border-gray-700 hover:text-white hover:border-gray-500',
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseClasses} ${variants[variant]}`}
    >
      <span>{label}</span>
      {count !== undefined && (
        <span
          className={`text-[10px] px-1.5 py-0.5 rounded-full ${
            selected ? 'bg-black/20 text-white' : 'bg-white/10 text-gray-400'
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
};

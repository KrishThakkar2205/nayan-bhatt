import React from 'react';
import { Link } from 'react-router-dom';

interface InfluRunnerLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showBadge?: string;
  href?: string;
}

export const InfluRunnerLogo: React.FC<InfluRunnerLogoProps> = ({
  variant = 'dark',
  size = 'md',
  showBadge,
  href = '/reviews',
}) => {
  const sizeClasses = {
    sm: 'text-lg gap-2',
    md: 'text-xl gap-2.5',
    lg: 'text-2xl gap-3',
  };

  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  const content = (
    <div className={`inline-flex items-center font-heading font-black tracking-wider uppercase ${sizeClasses[size]} select-none group`}>
      {/* Dynamic Running-Line Logo Icon */}
      <div className={`relative flex items-center justify-center ${iconSizes[size]} bg-gradient-to-br from-[#1F1F24] to-[#121215] border border-white/10 rounded-xl shadow-lg group-hover:border-[#E8500A]/50 transition-all duration-300`}>
        {/* Subtle orange glow */}
        <div className="absolute inset-0 bg-[#E8500A]/10 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <svg viewBox="0 0 32 32" fill="none" className="w-3/5 h-3/5 relative z-10">
          <path
            d="M4 22C9 22 10 10 16 10C22 10 23 22 28 22"
            stroke="#E8500A"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="28" cy="22" r="2.5" fill="#E8500A" />
          <path
            d="M12 10L16 6L20 10"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span className="flex items-center text-white font-extrabold tracking-tight">
          INFLU<span className="text-[#E8500A]">RUNNER</span>
        </span>
        {showBadge && (
          <span className="text-[10px] tracking-widest font-mono text-gray-400 font-semibold mt-0.5">
            {showBadge}
          </span>
        )}
      </div>
    </div>
  );

  if (href) {
    return <Link to={href} className="inline-block transition-transform active:scale-95">{content}</Link>;
  }

  return content;
};

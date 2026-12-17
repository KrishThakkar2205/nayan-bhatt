import React from 'react';

interface RunningLineProps {
  className?: string;
  variant?: 'horizontal' | 'curved' | 'glow';
  showLabels?: boolean;
}

export const RunningLineDecoration: React.FC<RunningLineProps> = ({
  className = '',
  variant = 'curved',
  showLabels = false,
}) => {
  if (variant === 'horizontal') {
    return (
      <div className={`relative w-full py-4 flex flex-col items-center overflow-hidden ${className}`}>
        <svg className="w-full h-8" viewBox="0 0 1000 32" preserveAspectRatio="none" fill="none">
          <path
            d="M 0 16 Q 250 2, 500 16 T 1000 16"
            stroke="url(#orange-line-gradient)"
            strokeWidth="2"
            strokeDasharray="8 6"
            className="animate-running-line"
          />
          <defs>
            <linearGradient id="orange-line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E8500A" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#E8500A" stopOpacity="1" />
              <stop offset="100%" stopColor="#E8500A" stopOpacity="0.2" />
            </linearGradient>
          </defs>
        </svg>

        {showLabels && (
          <div className="flex justify-between w-full max-w-xl text-[11px] font-mono tracking-widest text-gray-500 uppercase mt-1 px-4">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#E8500A]"></span>Creator</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#E8500A]"></span>Collaboration</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-[#E8500A]"></span>Growth</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative pointer-events-none select-none ${className}`}>
      <svg viewBox="0 0 400 100" fill="none" className="w-full h-auto opacity-75">
        <path
          d="M10 80 C 120 10, 280 90, 390 20"
          stroke="#E8500A"
          strokeWidth="3"
          strokeLinecap="round"
          className="animate-running-line"
        />
        <circle cx="390" cy="20" r="4" fill="#E8500A" />
      </svg>
    </div>
  );
};

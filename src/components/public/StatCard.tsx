import React from 'react';

interface StatCardProps {
  value: string;
  label: string;
  sublabel?: string;
  icon?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ value, label, sublabel, icon }) => {
  return (
    <div className="relative group p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#18181D] to-[#121215] border border-white/10 hover:border-[#E8500A]/40 transition-all duration-300 shadow-xl overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-[#E8500A]/10 rounded-full blur-xl group-hover:bg-[#E8500A]/20 transition-all" />

      {icon && (
        <div className="w-10 h-10 rounded-xl bg-[#E8500A]/10 border border-[#E8500A]/20 flex items-center justify-center text-[#E8500A] mb-4">
          {icon}
        </div>
      )}

      <div className="font-heading font-black text-4xl sm:text-5xl text-white tracking-tight mb-2 group-hover:text-[#E8500A] transition-colors">
        {value}
      </div>

      <div className="font-heading font-bold text-sm sm:text-base text-gray-200 mb-1">
        {label}
      </div>

      {sublabel && (
        <div className="text-xs text-gray-400 font-mono tracking-wide">
          {sublabel}
        </div>
      )}
    </div>
  );
};

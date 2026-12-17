import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Heart } from 'lucide-react';
import { RunningLineDecoration } from '../common/RunningLineDecoration';

interface SuccessStateProps {
  creatorName: string;
  onClose?: () => void;
}

export const SuccessState: React.FC<SuccessStateProps> = ({ creatorName, onClose }) => {
  const firstName = creatorName.split(' ')[0] || creatorName;

  return (
    <div className="flex flex-col items-center text-center p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#18181D] via-[#141417] to-[#161210] border border-[#E8500A]/30 shadow-2xl my-8 relative overflow-hidden animate-fadeIn">
      {/* Background ambient light */}
      <div className="absolute top-0 right-1/2 translate-x-1/2 w-80 h-80 bg-[#E8500A]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Success Badge Icon */}
      <div className="w-20 h-20 rounded-3xl bg-[#E8500A]/10 border border-[#E8500A]/30 flex items-center justify-center text-[#E8500A] mb-6 shadow-xl relative z-10 animate-bounce">
        <CheckCircle2 className="w-10 h-10" />
      </div>

      <h1 className="font-heading font-black text-3xl sm:text-5xl text-white mb-4 relative z-10 flex items-center gap-2">
        <span>Thank you, {firstName}.</span>
        <Heart className="w-8 h-8 fill-red-500 text-red-500 inline-block animate-pulse" />
      </h1>

      <p className="text-gray-300 text-base sm:text-lg max-w-xl mb-8 relative z-10 font-normal leading-relaxed">
        Your feedback has been received. It helps us build a better experience for creators.
      </p>

      {/* Running line animation */}
      <div className="w-full max-w-md my-4 relative z-10">
        <RunningLineDecoration variant="horizontal" showLabels={true} />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-8 relative z-10">
        <Link
          to="/reviews"
          className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#E8500A] hover:bg-[#ff5a13] text-white font-bold text-sm transition-all shadow-lg shadow-[#E8500A]/30 flex items-center justify-center gap-2"
        >
          <span>Visit InfluRunner →</span>
        </Link>

        {onClose && (
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 font-semibold text-sm transition-colors"
          >
            Close Window
          </button>
        )}
      </div>
    </div>
  );
};

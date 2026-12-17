import React from 'react';
import { ArrowRight, Lock } from 'lucide-react';

interface SubmitButtonProps {
  disabled: boolean;
  label?: string;
  onClick?: () => void;
  loading?: boolean;
}

export const SubmitButton: React.FC<SubmitButtonProps> = ({
  disabled,
  label = 'Share My Experience →',
  onClick,
  loading = false,
}) => {
  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="submit"
        disabled={disabled || loading}
        onClick={onClick}
        className={`w-full sm:w-auto min-w-[280px] px-8 py-4 rounded-2xl font-heading font-extrabold text-base tracking-wide transition-all duration-300 flex items-center justify-center gap-3 shadow-xl ${
          disabled
            ? 'bg-gray-800 text-gray-500 border border-gray-700 cursor-not-allowed shadow-none'
            : 'bg-[#E8500A] hover:bg-[#ff5b13] text-white shadow-[#E8500A]/30 hover:shadow-[#E8500A]/50 hover:-translate-y-0.5 active:translate-y-0'
        }`}
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Submitting...</span>
          </span>
        ) : (
          <>
            <span>{label}</span>
            {!disabled && <ArrowRight className="w-5 h-5" />}
          </>
        )}
      </button>

      {disabled && (
        <p className="text-xs text-gray-500 flex items-center gap-1.5 font-mono">
          <Lock className="w-3.5 h-3.5" />
          Please select a rating and enter what you appreciated to submit.
        </p>
      )}
    </div>
  );
};

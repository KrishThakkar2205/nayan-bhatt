import React from 'react';
import { Sparkles, MessageSquareOff } from 'lucide-react';
import { RunningLineDecoration } from './RunningLineDecoration';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  variant?: 'admin' | 'public';
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No reviews yet',
  description = 'Your creator stories will appear here.',
  actionText,
  onAction,
  variant = 'public',
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center rounded-2xl border border-white/5 bg-[#141417]/60 backdrop-blur-sm my-8 relative overflow-hidden">
      <div className="w-16 h-16 rounded-2xl bg-[#E8500A]/10 border border-[#E8500A]/20 flex items-center justify-center mb-4 text-[#E8500A]">
        {variant === 'admin' ? (
          <Sparkles className="w-8 h-8" />
        ) : (
          <MessageSquareOff className="w-8 h-8" />
        )}
      </div>

      <h3 className="font-heading text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm max-w-md mb-6">{description}</p>

      <RunningLineDecoration className="max-w-xs my-2 opacity-50" />

      {actionText && onAction && (
        <button
          onClick={onAction}
          className="mt-4 px-5 py-2.5 rounded-xl bg-[#E8500A] text-white font-semibold text-sm hover:bg-[#ff5d14] transition-all duration-200 shadow-lg shadow-[#E8500A]/25"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};

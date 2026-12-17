import React from 'react';

interface TextareaFieldProps {
  id: string;
  heading: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
  supportingExamples?: string[];
  onTagClick?: (tag: string) => void;
  supportingNote?: string;
}

export const TextareaField: React.FC<TextareaFieldProps> = ({
  id,
  heading,
  placeholder,
  value,
  onChange,
  required = false,
  supportingExamples,
  onTagClick,
  supportingNote,
}) => {
  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block font-heading font-bold text-lg sm:text-xl text-white">
        {heading} {required && <span className="text-[#E8500A]">*</span>}
      </label>

      <div className="relative">
        <textarea
          id={id}
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full p-4 sm:p-5 rounded-2xl bg-[#141417] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#E8500A] focus:ring-2 focus:ring-[#E8500A]/30 text-base leading-relaxed transition-all resize-y min-h-[120px]"
        />
      </div>

      {/* Supporting Examples Chips */}
      {supportingExamples && supportingExamples.length > 0 && (
        <div className="pt-1">
          <div className="text-xs text-gray-400 mb-2 font-mono uppercase tracking-wider">
            Inspiration topics:
          </div>
          <div className="flex flex-wrap gap-2">
            {supportingExamples.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => {
                  if (onTagClick) onTagClick(ex);
                  else {
                    const separator = value.trim() ? ' · ' : '';
                    onChange(value + separator + ex);
                  }
                }}
                className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 hover:border-[#E8500A]/40 hover:bg-[#E8500A]/10 text-gray-300 hover:text-white transition-all cursor-pointer"
              >
                + {ex}
              </button>
            ))}
          </div>
        </div>
      )}

      {supportingNote && (
        <p className="text-xs text-gray-400 italic mt-1">{supportingNote}</p>
      )}
    </div>
  );
};

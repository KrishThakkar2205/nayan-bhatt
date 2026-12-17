import React, { useState } from 'react';
import { X, Copy, Check, ExternalLink, Sparkles, Link2 } from 'lucide-react';
import { useReviews } from '../../context/ReviewContext';
import { ReviewRequest } from '../../types';

interface GenerateReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessToast?: (msg: string) => void;
}

export const GenerateReviewModal: React.FC<GenerateReviewModalProps> = ({
  isOpen,
  onClose,
  onSuccessToast,
}) => {
  const { generateReviewLink } = useReviews();
  const [creatorName, setCreatorName] = useState('');
  const [generatedRequest, setGeneratedRequest] = useState<ReviewRequest | null>(null);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!creatorName.trim()) return;

    const request = generateReviewLink(creatorName.trim());
    setGeneratedRequest(request);
  };

  const getFullUrl = (id: string) => {
    const origin = window.location.origin;
    return `${origin}/review/${id}`;
  };

  const handleCopy = () => {
    if (!generatedRequest) return;
    const url = getFullUrl(generatedRequest.id);
    navigator.clipboard.writeText(url);
    setCopied(true);
    if (onSuccessToast) onSuccessToast('Review link copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCopyAndClose = () => {
    handleCopy();
    setTimeout(() => {
      handleClose();
    }, 400);
  };

  const handleClose = () => {
    setCreatorName('');
    setGeneratedRequest(null);
    setCopied(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#141418] border border-white/10 shadow-2xl p-5 sm:p-8 overflow-hidden max-h-[92vh] overflow-y-auto">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#E8500A]/10 rounded-full blur-2xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 sm:pb-4 border-b border-white/10 mb-5 sm:mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#E8500A]/10 border border-[#E8500A]/20 flex items-center justify-center text-[#E8500A] shrink-0">
              <Link2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base sm:text-lg text-white">Generate Creator Review Link</h3>
              <p className="text-[11px] sm:text-xs text-gray-400">Personalized link for feedback collection</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 sm:p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Input Form */}
        {!generatedRequest ? (
          <form onSubmit={handleGenerate} className="space-y-5 sm:space-y-6">
            <div>
              <label className="block text-xs font-mono font-semibold text-gray-300 uppercase tracking-wider mb-2">
                Creator Name <span className="text-[#E8500A]">*</span>
              </label>
              <input
                type="text"
                required
                value={creatorName}
                onChange={(e) => setCreatorName(e.target.value)}
                placeholder="e.g. Riya Shah"
                className="w-full px-4 py-3 rounded-xl bg-[#1C1C22] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#E8500A] focus:ring-1 focus:ring-[#E8500A] text-base sm:text-sm transition-all"
                autoFocus
              />
              <p className="mt-2 text-xs text-gray-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#E8500A] shrink-0" />
                The creator will see a dynamic greeting when opening this link.
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!creatorName.trim()}
                className="px-6 py-2.5 rounded-xl bg-[#E8500A] disabled:opacity-50 hover:bg-[#ff5a13] text-white text-xs font-bold transition-all shadow-lg shadow-[#E8500A]/20"
              >
                Generate Link →
              </button>
            </div>
          </form>
        ) : (
          /* Step 2: Generated Result */
          <div className="space-y-5 sm:space-y-6 animate-fadeIn">
            <div className="p-4 rounded-xl bg-[#1C1C22] border border-[#E8500A]/30 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400 font-mono">Status</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold text-[11px]">
                  Link Generated
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5 text-xs">
                <div>
                  <span className="text-gray-500 block text-[10px] font-mono">CREATOR</span>
                  <span className="font-bold text-white truncate block">{generatedRequest.creatorName}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px] font-mono">REVIEW ID</span>
                  <span className="font-mono text-[#E8500A] font-bold">{generatedRequest.id}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-white/5">
                <span className="text-gray-500 block text-[10px] font-mono mb-1">GENERATED URL</span>
                <div className="p-2.5 rounded-lg bg-black/40 border border-white/10 font-mono text-xs text-gray-200 select-all truncate">
                  {getFullUrl(generatedRequest.id)}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold border border-white/10 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>

              <button
                onClick={handleCopyAndClose}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E8500A] hover:bg-[#ff5a13] text-white text-xs font-bold transition-all shadow-md shadow-[#E8500A]/20"
              >
                <span>Copy & Close</span>
              </button>

              <a
                href={`/review/${generatedRequest.id}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-semibold border border-white/10 transition-colors"
              >
                <span>Open Review</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

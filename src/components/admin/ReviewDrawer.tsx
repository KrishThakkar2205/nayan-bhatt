import React from 'react';
import { X, Lock, CheckCircle2, XCircle, Trash2, Calendar, Tag, ShieldCheck, User } from 'lucide-react';
import { CreatorReview } from '../../types';
import { StarRating } from '../common/StarRating';
import { useReviews } from '../../context/ReviewContext';

interface ReviewDrawerProps {
  review: CreatorReview | null;
  onClose: () => void;
  onToast?: (msg: string) => void;
}

export const ReviewDrawer: React.FC<ReviewDrawerProps> = ({ review, onClose, onToast }) => {
  const { updateReviewStatus, deleteReview } = useReviews();

  if (!review) return null;

  const handlePublish = () => {
    updateReviewStatus(review.id, 'published');
    if (onToast) onToast(`Review from ${review.creatorName} is now Published!`);
  };

  const handleUnpublish = () => {
    updateReviewStatus(review.id, 'pending');
    if (onToast) onToast(`Review from ${review.creatorName} set to Pending.`);
  };

  const handleReject = () => {
    updateReviewStatus(review.id, 'rejected');
    if (onToast) onToast(`Review from ${review.creatorName} has been Rejected.`);
  };

  const handleDelete = () => {
    deleteReview(review.id);
    if (onToast) onToast(`Review deleted.`);
    onClose();
  };

  const statusColors = {
    published: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    submitted: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-0 sm:pl-10">
        <div className="w-screen max-w-full sm:max-w-xl bg-[#141418] border-l border-white/10 shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideLeft">
          
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#141418] z-10">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#E8500A]/10 border border-[#E8500A]/20 flex items-center justify-center text-[#E8500A] shrink-0">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-base sm:text-lg text-white truncate">Review Details</h3>
                <p className="text-[11px] sm:text-xs text-gray-400 font-mono">ID: {review.id}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-mono font-semibold uppercase border ${
                  statusColors[review.status]
                }`}
              >
                {review.status}
              </span>
              <button
                onClick={onClose}
                className="p-1.5 sm:p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-4 sm:p-6 space-y-6 sm:space-y-8 flex-1">
            {/* Rating Section */}
            <div className="p-4 rounded-2xl bg-[#1C1C22] border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs text-gray-400 block font-mono uppercase mb-1">Overall Rating</span>
                <div className="flex items-center gap-2">
                  <StarRating value={review.rating} size="lg" />
                  <span className="font-heading font-black text-xl text-white">{review.rating}.0</span>
                </div>
              </div>
              <div className="text-left sm:text-right pt-2 sm:pt-0 border-t sm:border-t-0 border-white/5 w-full sm:w-auto">
                <span className="text-[10px] text-gray-500 font-mono block">SUBMITTED DATE</span>
                <span className="text-xs font-semibold text-gray-300 flex items-center gap-1 mt-0.5 sm:mt-1">
                  <Calendar className="w-3.5 h-3.5 text-[#E8500A]" />
                  {review.createdAt}
                </span>
              </div>
            </div>

            {/* Creator Metadata */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-3 sm:gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-[#E8500A] to-amber-500 flex items-center justify-center font-heading font-black text-white text-sm sm:text-lg shrink-0">
                {review.creatorName.slice(0, 2).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="font-heading font-bold text-white text-sm sm:text-base flex items-center gap-1.5 truncate">
                  <User className="w-4 h-4 text-[#E8500A] shrink-0" />
                  <span className="truncate">{review.creatorName}</span>
                </div>
                <div className="text-xs text-gray-400 truncate">
                  {review.creatorCategory} · {review.creatorLocation}
                </div>
              </div>
            </div>

            {/* Section 1: What they appreciated (Public Preview) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-bold text-xs sm:text-sm text-white uppercase tracking-wider">
                  What they appreciated
                </h4>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  Public Ready
                </span>
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#1C1C22] border border-white/10 text-gray-200 text-xs sm:text-sm leading-relaxed">
                "{review.appreciation}"
              </div>
            </div>

            {/* Section 2: What can be improved (Internal Feedback) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-bold text-xs sm:text-sm text-white uppercase tracking-wider flex items-center gap-2">
                  <span>What can be improved</span>
                </h4>
                <span className="inline-flex items-center gap-1 text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  <Lock className="w-3 h-3" />
                  Internal Feedback
                </span>
              </div>
              <div className="p-3.5 sm:p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-gray-300 text-xs sm:text-sm leading-relaxed">
                {review.improvement ? (
                  `"${review.improvement}"`
                ) : (
                  <span className="text-gray-500 italic">No specific improvement feedback provided.</span>
                )}
              </div>
            </div>

            {/* Tags */}
            {review.tags && review.tags.length > 0 && (
              <div className="space-y-2">
                <h4 className="font-heading font-bold text-xs text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#E8500A]" />
                  <span>Detected Feedback Themes</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {review.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/5 border border-white/10 text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="p-4 sm:p-6 border-t border-white/10 bg-[#121215] sticky bottom-0 space-y-3">
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {review.status === 'published' ? (
                <button
                  onClick={handleUnpublish}
                  className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 font-semibold text-xs transition-colors"
                >
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Unpublish</span>
                </button>
              ) : (
                <button
                  onClick={handlePublish}
                  className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-[#E8500A] hover:bg-[#ff5a13] text-white font-bold text-xs transition-all shadow-lg shadow-[#E8500A]/20"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Publish Review</span>
                </button>
              )}

              {review.status !== 'rejected' ? (
                <button
                  onClick={handleReject}
                  className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 font-semibold text-xs transition-colors"
                >
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Reject</span>
                </button>
              ) : (
                <button
                  onClick={handlePublish}
                  className="flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-[#E8500A] text-white font-bold text-xs"
                >
                  <span>Re-Approve</span>
                </button>
              )}
            </div>

            <button
              onClick={handleDelete}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-gray-500 hover:text-red-400 hover:bg-red-500/10 text-xs transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Review Record</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

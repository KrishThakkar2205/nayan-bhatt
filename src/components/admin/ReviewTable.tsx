import React, { useState } from 'react';
import { Search, Eye, CheckCircle2, XCircle, ArrowUpDown } from 'lucide-react';
import { CreatorReview } from '../../types';
import { StarRating } from '../common/StarRating';
import { useReviews } from '../../context/ReviewContext';

interface ReviewTableProps {
  onSelectReview: (review: CreatorReview) => void;
  onToast?: (msg: string) => void;
}

export const ReviewTable: React.FC<ReviewTableProps> = ({ onSelectReview, onToast }) => {
  const { reviews, updateReviewStatus } = useReviews();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusTab, setStatusTab] = useState<'all' | 'pending' | 'published' | 'rejected'>('all');

  // Filter reviews based on search & tab
  const filteredReviews = reviews.filter((rev) => {
    const matchesSearch =
      rev.creatorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rev.appreciation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rev.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusTab === 'all' || rev.status === statusTab;

    return matchesSearch && matchesStatus;
  });

  const statusBadge = (status: CreatorReview['status']) => {
    const styles = {
      published: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      submitted: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      pending: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      rejected: 'bg-red-500/10 text-red-400 border-red-500/20',
    };

    return (
      <span
        className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold uppercase border ${styles[status]}`}
      >
        {status}
      </span>
    );
  };

  const handleQuickPublish = (e: React.MouseEvent, rev: CreatorReview) => {
    e.stopPropagation();
    updateReviewStatus(rev.id, 'published');
    if (onToast) onToast(`Published review from ${rev.creatorName}`);
  };

  const handleQuickReject = (e: React.MouseEvent, rev: CreatorReview) => {
    e.stopPropagation();
    updateReviewStatus(rev.id, 'rejected');
    if (onToast) onToast(`Rejected review from ${rev.creatorName}`);
  };

  return (
    <div className="space-y-4">
      {/* Top Controls: Search Bar & Tabs */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Filter Tabs */}
        <div className="flex items-center p-1 rounded-xl bg-[#141417] border border-white/10 overflow-x-auto no-scrollbar max-w-full">
          {(['all', 'pending', 'published', 'rejected'] as const).map((tab) => {
            const count = tab === 'all' ? reviews.length : reviews.filter((r) => r.status === tab).length;
            const isSelected = statusTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setStatusTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-[#E8500A] text-white shadow-md'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <span>{tab}</span>
                <span className="ml-1 text-[10px] font-mono opacity-80">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative min-w-full sm:min-w-[260px]">
          <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search creators or review text..."
            className="w-full pl-10 pr-4 py-2.5 sm:py-2 rounded-xl bg-[#141417] border border-white/10 text-white placeholder-gray-500 text-base sm:text-xs focus:outline-none focus:border-[#E8500A] transition-colors"
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="rounded-2xl border border-white/10 bg-[#141417] overflow-hidden shadow-xl">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left text-xs border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-white/10 bg-[#1A1A1F] text-gray-400 font-mono uppercase text-[10px] tracking-wider">
                <th className="p-3.5 sm:p-4 pl-4 sm:pl-6">Creator</th>
                <th className="p-3.5 sm:p-4">Rating</th>
                <th className="p-3.5 sm:p-4">Review Preview</th>
                <th className="p-3.5 sm:p-4">Status</th>
                <th className="p-3.5 sm:p-4">
                  <span className="flex items-center gap-1">
                    Created <ArrowUpDown className="w-3 h-3 text-gray-500" />
                  </span>
                </th>
                <th className="p-3.5 sm:p-4 pr-4 sm:pr-6 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/5 text-gray-300">
              {filteredReviews.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-gray-500">
                    No reviews found matching your filter criteria.
                  </td>
                </tr>
              ) : (
                filteredReviews.map((rev) => (
                  <tr
                    key={rev.id}
                    onClick={() => onSelectReview(rev)}
                    className="hover:bg-white/5 transition-colors cursor-pointer group"
                  >
                    {/* Creator */}
                    <td className="p-3.5 sm:p-4 pl-4 sm:pl-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#E8500A] to-amber-500 flex items-center justify-center font-bold text-white text-xs shrink-0">
                          {rev.creatorName.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-white group-hover:text-[#E8500A] transition-colors truncate">
                            {rev.creatorName}
                          </div>
                          <div className="text-[10px] text-gray-500 font-mono">{rev.id}</div>
                        </div>
                      </div>
                    </td>

                    {/* Rating */}
                    <td className="p-3.5 sm:p-4 whitespace-nowrap">
                      <StarRating value={rev.rating} size="sm" />
                    </td>

                    {/* Review Preview */}
                    <td className="p-3.5 sm:p-4 max-w-[200px] sm:max-w-md">
                      <p className="truncate text-gray-300 text-xs font-normal">
                        "{rev.appreciation}"
                      </p>
                    </td>

                    {/* Status */}
                    <td className="p-3.5 sm:p-4 whitespace-nowrap">{statusBadge(rev.status)}</td>

                    {/* Created */}
                    <td className="p-3.5 sm:p-4 whitespace-nowrap font-mono text-[11px] text-gray-400">
                      {rev.createdAt}
                    </td>

                    {/* Quick Actions */}
                    <td className="p-3.5 sm:p-4 pr-4 sm:pr-6 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                        {rev.status !== 'published' && (
                          <button
                            onClick={(e) => handleQuickPublish(e, rev)}
                            className="p-1.5 text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors"
                            title="Publish Review"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                        {rev.status !== 'rejected' && (
                          <button
                            onClick={(e) => handleQuickReject(e, rev)}
                            className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                            title="Reject Review"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => onSelectReview(rev)}
                          className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  Plus,
  Star,
  MessageSquare,
  Clock,
  CheckCircle2,
  Menu,
  X,
  RotateCcw,
} from 'lucide-react';
import { useReviews } from '../context/ReviewContext';
import { CreatorReview } from '../types';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { ReviewTable } from '../components/admin/ReviewTable';
import { ReviewDrawer } from '../components/admin/ReviewDrawer';
import { GenerateReviewModal } from '../components/admin/GenerateReviewModal';
import { Toast } from '../components/common/Toast';

export const AdminReviewsPage: React.FC = () => {
  const { stats, resetToMockData } = useReviews();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState<CreatorReview | null>(null);
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  return (
    <div className="min-h-screen bg-[#0F0F11] text-gray-100 flex flex-col md:flex-row font-sans selection:bg-[#E8500A]">
      {/* Toast notifications */}
      <Toast
        message={toastMessage || ''}
        isOpen={!!toastMessage}
        onClose={() => setToastMessage(null)}
      />

      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#121215] border-b border-white/10 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/10"
          >
            {mobileSidebarOpen ? <X className="w-6 h-6 text-[#E8500A]" /> : <Menu className="w-6 h-6" />}
          </button>
          <span className="font-heading font-extrabold text-white text-base tracking-tight">
            INFLU<span className="text-[#E8500A]">RUNNER</span> ADMIN
          </span>
        </div>

        <button
          onClick={() => setIsGenerateModalOpen(true)}
          className="px-3 py-1.5 rounded-lg bg-[#E8500A] text-white text-xs font-bold flex items-center gap-1 shadow-md"
        >
          <Plus className="w-4 h-4" />
          <span>New Link</span>
        </button>
      </div>

      {/* Desktop Sidebar */}
      <div className="hidden md:block w-64 shrink-0 h-screen sticky top-0">
        <AdminSidebar />
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/80 backdrop-blur-sm">
          <div className="w-64 h-full">
            <AdminSidebar onCloseMobile={() => setMobileSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Admin Body */}
      <div className="flex-1 min-w-0 p-4 sm:p-8 space-y-8 overflow-y-auto">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <h1 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight">
              Creator Reviews
            </h1>
            <p className="text-gray-400 text-xs sm:text-sm font-medium mt-1">
              Manage creator feedback and review requests.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={resetToMockData}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              title="Reset Demo Data"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsGenerateModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E8500A] hover:bg-[#ff5a13] text-white font-bold text-xs sm:text-sm transition-all shadow-lg shadow-[#E8500A]/25"
            >
              <Plus className="w-4 h-4" />
              <span>Generate Review Link</span>
            </button>
          </div>
        </div>

        {/* Compact KPI Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-[#141417] border border-white/10 shadow-lg space-y-1">
            <div className="flex items-center justify-between text-xs font-mono text-gray-400">
              <span>TOTAL REVIEWS</span>
              <MessageSquare className="w-4 h-4 text-[#E8500A]" />
            </div>
            <div className="font-heading font-black text-3xl text-white">
              {stats.totalReviews}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#141417] border border-white/10 shadow-lg space-y-1">
            <div className="flex items-center justify-between text-xs font-mono text-gray-400">
              <span>AVG RATING</span>
              <Star className="w-4 h-4 fill-[#E8500A] text-[#E8500A]" />
            </div>
            <div className="font-heading font-black text-3xl text-white">
              {stats.averageRating} <span className="text-sm font-normal text-gray-400">★</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#141417] border border-white/10 shadow-lg space-y-1">
            <div className="flex items-center justify-between text-xs font-mono text-amber-400">
              <span>PENDING REVIEWS</span>
              <Clock className="w-4 h-4" />
            </div>
            <div className="font-heading font-black text-3xl text-amber-400">
              {stats.pendingCount}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#141417] border border-white/10 shadow-lg space-y-1">
            <div className="flex items-center justify-between text-xs font-mono text-emerald-400">
              <span>PUBLISHED</span>
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div className="font-heading font-black text-3xl text-emerald-400">
              {stats.publishedCount}
            </div>
          </div>
        </div>

        {/* Main Reviews Table */}
        <ReviewTable
          onSelectReview={(rev) => setSelectedReview(rev)}
          onToast={showToast}
        />
      </div>

      {/* Review Details Moderation Drawer */}
      <ReviewDrawer
        review={selectedReview}
        onClose={() => setSelectedReview(null)}
        onToast={showToast}
      />

      {/* Generate Link Modal */}
      <GenerateReviewModal
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
        onSuccessToast={showToast}
      />
    </div>
  );
};

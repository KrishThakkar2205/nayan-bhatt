import React, { useState } from 'react';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { AnalyticsChart } from '../components/admin/AnalyticsChart';
import { Menu, X, Plus } from 'lucide-react';
import { GenerateReviewModal } from '../components/admin/GenerateReviewModal';
import { Toast } from '../components/common/Toast';

export const AdminAnalyticsPage: React.FC = () => {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#0F0F11] text-gray-100 flex flex-col md:flex-row font-sans selection:bg-[#E8500A]">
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
            INFLU<span className="text-[#E8500A]">RUNNER</span> ANALYTICS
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

      {/* Main Analytics Content */}
      <div className="flex-1 min-w-0 p-4 sm:p-8 space-y-8 overflow-y-auto">
        <div className="border-b border-white/10 pb-6">
          <h1 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight">
            Creator Review Analytics
          </h1>
          <p className="text-gray-400 text-xs sm:text-sm font-medium mt-1">
            Deep insights on creator satisfaction, rating trends, and feedback themes.
          </p>
        </div>

        <AnalyticsChart />
      </div>

      <GenerateReviewModal
        isOpen={isGenerateModalOpen}
        onClose={() => setIsGenerateModalOpen(false)}
        onSuccessToast={(msg) => setToastMessage(msg)}
      />
    </div>
  );
};

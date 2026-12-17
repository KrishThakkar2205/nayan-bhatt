import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquareText,
  Clock,
  CheckCircle2,
  Users,
  BarChart3,
  Settings,
  ShieldCheck,
  ExternalLink,
  ChevronRight,
  LogOut,
} from 'lucide-react';
import { InfluRunnerLogo } from '../common/InfluRunnerLogo';

interface AdminSidebarProps {
  onCloseMobile?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ onCloseMobile }) => {
  const location = useLocation();

  const navItems = [
    { label: 'Overview', path: '/admin/reviews', icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: 'All Reviews', path: '/admin/reviews#all', icon: <MessageSquareText className="w-4 h-4" /> },
    { label: 'Pending Reviews', path: '/admin/reviews#pending', icon: <Clock className="w-4 h-4" /> },
    { label: 'Published', path: '/admin/reviews#published', icon: <CheckCircle2 className="w-4 h-4" /> },
    { label: 'Analytics', path: '/admin/reviews/analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { label: 'Creators', path: '/admin/reviews#creators', icon: <Users className="w-4 h-4" /> },
    { label: 'Settings', path: '/admin/reviews#settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-64 h-full bg-[#121215] border-r border-white/10 flex flex-col justify-between p-4 select-none">
      <div>
        {/* Logo & Admin Badge */}
        <div className="pb-6 border-b border-white/10 pt-2 px-2">
          <InfluRunnerLogo size="sm" showBadge="ADMIN PANEL" href="/admin/reviews" />
        </div>

        {/* Navigation links */}
        <div className="mt-6 space-y-1">
          <div className="px-3 text-[10px] font-mono tracking-widest text-gray-500 uppercase font-bold mb-2">
            MANAGEMENT
          </div>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                onClick={onCloseMobile}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-[#E8500A] text-white font-semibold shadow-md shadow-[#E8500A]/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-3.5 h-3.5" />}
              </Link>
            );
          })}
        </div>

        {/* Quick Link to Public Page */}
        <div className="mt-8 px-2">
          <Link
            to="/reviews"
            target="_blank"
            className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-xs text-gray-300 hover:text-white transition-all group"
          >
            <div className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-[#E8500A]" />
              <span>View Public Page</span>
            </div>
            <span className="text-[10px] font-mono text-gray-500 group-hover:text-gray-400">/reviews</span>
          </Link>
        </div>
      </div>

      {/* Admin Profile Footer */}
      <div className="pt-4 border-t border-white/10">
        <div className="flex items-center justify-between p-2 rounded-xl bg-white/5 border border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#E8500A] to-amber-500 flex items-center justify-center text-white font-bold text-xs shadow-md">
              K
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1">
                <span>Krish</span>
                <ShieldCheck className="w-3 h-3 text-[#E8500A]" />
              </div>
              <div className="text-[10px] text-gray-400 font-mono">Lead Admin</div>
            </div>
          </div>
          <button
            title="Log out (Demo)"
            className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  );
};

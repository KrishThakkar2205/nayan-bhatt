import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { InfluRunnerLogo } from '../common/InfluRunnerLogo';

export const PublicNavbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Home', path: '/reviews' },
    { label: 'For Creators', path: '/reviews#creators' },
    { label: 'Reviews', path: '/reviews' },
    { label: 'Admin Portal', path: '/admin/reviews', isSpecial: true },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0F0F11]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <InfluRunnerLogo size="md" href="/reviews" />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path && !link.isSpecial;
              return (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-[#E8500A] ${
                    isActive ? 'text-[#E8500A] font-semibold' : 'text-gray-300'
                  } ${link.isSpecial ? 'flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-400 hover:text-white hover:bg-white/10' : ''}`}
                >
                  {link.isSpecial && <ShieldCheck className="w-3.5 h-3.5 text-[#E8500A]" />}
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/reviews"
              className="group relative inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#E8500A] hover:bg-[#ff5a13] text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-[#E8500A]/20 hover:shadow-[#E8500A]/40 hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Join InfluRunner</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-3">
            <Link
              to="/admin/reviews"
              className="p-2 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-400"
              title="Admin Portal"
            >
              <ShieldCheck className="w-4 h-4 text-[#E8500A]" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#E8500A]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#141418] px-4 pt-4 pb-6 space-y-4 animate-slideDown">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-medium text-gray-200 hover:text-[#E8500A] py-2 border-b border-white/5"
              >
                <span className="flex items-center gap-2">
                  {link.isSpecial && <ShieldCheck className="w-4 h-4 text-[#E8500A]" />}
                  {link.label}
                </span>
                <ArrowRight className="w-4 h-4 text-gray-500" />
              </Link>
            ))}
          </nav>
          <div className="pt-2">
            <Link
              to="/reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#E8500A] text-white font-semibold text-sm shadow-lg shadow-[#E8500A]/25"
            >
              <span>Join InfluRunner</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { InfluRunnerLogo } from '../components/common/InfluRunnerLogo';
import { RunningLineDecoration } from '../components/common/RunningLineDecoration';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0F0F11] flex flex-col justify-between p-6">
      <header className="max-w-7xl mx-auto w-full flex items-center justify-between py-4">
        <InfluRunnerLogo href="/reviews" />
      </header>

      <main className="max-w-md mx-auto text-center space-y-6 py-16">
        <div className="font-heading font-black text-7xl text-[#E8500A]">404</div>
        <h1 className="font-heading font-bold text-2xl text-white">Page Not Found</h1>
        <p className="text-gray-400 text-sm">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <RunningLineDecoration variant="horizontal" />
        <div>
          <Link
            to="/reviews"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E8500A] text-white font-bold text-sm shadow-lg shadow-[#E8500A]/25"
          >
            <span>Return to Public Reviews →</span>
          </Link>
        </div>
      </main>

      <footer className="py-4 text-center text-xs text-gray-500 font-mono">
        InfluRunner — Where Creators Run The Show
      </footer>
    </div>
  );
};

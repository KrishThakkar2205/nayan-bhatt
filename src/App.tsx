import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ReviewProvider } from './context/ReviewContext';
import { PublicReviewsPage } from './pages/PublicReviewsPage';
import { ReviewSubmissionPage } from './pages/ReviewSubmissionPage';
import { AdminReviewsPage } from './pages/AdminReviewsPage';
import { AdminAnalyticsPage } from './pages/AdminAnalyticsPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <ReviewProvider>
      <Router>
        <Routes>
          {/* Default Home -> Public Reviews */}
          <Route path="/" element={<Navigate to="/reviews" replace />} />
          <Route path="/reviews" element={<PublicReviewsPage />} />

          {/* Creator Review Link Route */}
          <Route path="/review/:reviewId" element={<ReviewSubmissionPage />} />

          {/* Admin Management Routes */}
          <Route path="/admin" element={<Navigate to="/admin/reviews" replace />} />
          <Route path="/admin/reviews" element={<AdminReviewsPage />} />
          <Route path="/admin/reviews/analytics" element={<AdminAnalyticsPage />} />

          {/* Fallback 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Router>
    </ReviewProvider>
  );
};

export default App;

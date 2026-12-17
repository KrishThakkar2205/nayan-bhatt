import React, { createContext, useContext, useState, useEffect } from 'react';
import { CreatorReview, ReviewRequest, StatsSummary } from '../types';
import { INITIAL_REVIEWS, INITIAL_REVIEW_REQUESTS } from '../data/mockData';
import {
  validateReviewLinkApi,
  submitReviewApi,
  getPublishedReviewsApi,
  ValidationResponse,
  ApiSubmitResponse,
} from '../api/creatorReviewApi';

interface ReviewContextType {
  reviews: CreatorReview[];
  requests: ReviewRequest[];
  publishedReviews: CreatorReview[];
  pendingReviews: CreatorReview[];
  stats: StatsSummary;
  getReviewRequest: (id: string) => ReviewRequest | undefined;
  getReviewById: (id: string) => CreatorReview | undefined;
  validateReviewLink: (id: string) => Promise<ValidationResponse>;
  submitReview: (payload: {
    id: string;
    creatorName: string;
    rating: number;
    appreciation: string;
    improvement: string;
  }) => Promise<{ review: CreatorReview; apiResult: ApiSubmitResponse }>;
  generateReviewLink: (creatorName: string) => ReviewRequest;
  updateReviewStatus: (id: string, status: 'published' | 'rejected' | 'pending') => void;
  deleteReview: (id: string) => void;
  resetToMockData: () => void;
  refreshPublishedReviews: () => Promise<void>;
}

const STORAGE_KEY_REVIEWS = 'influrunner_reviews_v1';
const STORAGE_KEY_REQUESTS = 'influrunner_requests_v1';

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export const ReviewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reviews, setReviews] = useState<CreatorReview[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_REVIEWS);
      return stored ? JSON.parse(stored) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  const [requests, setRequests] = useState<ReviewRequest[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_REQUESTS);
      return stored ? JSON.parse(stored) : INITIAL_REVIEW_REQUESTS;
    } catch {
      return INITIAL_REVIEW_REQUESTS;
    }
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_REVIEWS, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_REQUESTS, JSON.stringify(requests));
  }, [requests]);

  // Fetch published reviews from API on mount
  const refreshPublishedReviews = async () => {
    const apiReviews = await getPublishedReviewsApi();
    if (apiReviews && apiReviews.length > 0) {
      setReviews((prev) => {
        // Retain non-published reviews from local state and combine with published from API
        const nonPublished = prev.filter((r) => r.status !== 'published');
        // Prevent duplicates
        const existingIds = new Set(nonPublished.map((r) => r.id.toUpperCase()));
        const uniqueApiReviews = apiReviews.filter((r) => !existingIds.has(r.id.toUpperCase()));
        return [...nonPublished, ...uniqueApiReviews];
      });
    }
  };

  useEffect(() => {
    refreshPublishedReviews();
  }, []);

  const publishedReviews = reviews.filter((r) => r.status === 'published');
  const pendingReviews = reviews.filter((r) => r.status === 'pending');
  const rejectedReviews = reviews.filter((r) => r.status === 'rejected');

  // Stats calculation
  const totalPublished = publishedReviews.length;
  const sumRating = publishedReviews.reduce((acc, r) => acc + r.rating, 0);
  const averageRating = totalPublished > 0 ? Number((sumRating / totalPublished).toFixed(1)) : 0;
  const recommendCount = publishedReviews.filter((r) => r.rating >= 4).length;
  const recommendPercentage = totalPublished > 0 ? Math.round((recommendCount / totalPublished) * 100) : 0;

  const stats: StatsSummary = {
    averageRating,
    totalReviews: reviews.length,
    pendingCount: pendingReviews.length,
    publishedCount: totalPublished,
    rejectedCount: rejectedReviews.length,
    recommendPercentage,
  };

  const getReviewRequest = (id: string) => {
    return requests.find((req) => req.id.toUpperCase() === id.toUpperCase());
  };

  const getReviewById = (id: string) => {
    return reviews.find((rev) => rev.id.toUpperCase() === id.toUpperCase());
  };

  /**
   * Validates review link via backend API (GET /creatorreview/validate/review/creator)
   * with automatic fallback if server is offline.
   */
  const validateReviewLink = async (id: string): Promise<ValidationResponse> => {
    const apiRes = await validateReviewLinkApi(id);
    if (apiRes.status === 200 || apiRes.status === 404) {
      return apiRes;
    }
    // Fallback: check local mock request/review status if API server is offline
    const req = getReviewRequest(id);
    const existing = getReviewById(id);
    if (req?.status === 'submitted' || existing?.status === 'submitted' || existing?.status === 'published') {
      return { isValid: false, message: 'Review already submitted', status: 404 };
    }
    if (req || existing) {
      return { isValid: true, message: 'Review is valid', status: 200 };
    }
    return { isValid: false, message: 'Review not found', status: 404 };
  };

  const generateReviewLink = (creatorName: string): ReviewRequest => {
    const chars = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const newId = `IR-${code}`;
    const newRequest: ReviewRequest = {
      id: newId,
      creatorName: creatorName.trim(),
      status: 'pending',
      createdAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    };

    setRequests((prev) => [newRequest, ...prev]);
    return newRequest;
  };

  /**
   * Submits review to backend API (POST /creatorreview/submit/review/creator)
   * and updates local state & storage.
   */
  const submitReview = async ({
    id,
    creatorName,
    rating,
    appreciation,
    improvement,
  }: {
    id: string;
    creatorName: string;
    rating: number;
    appreciation: string;
    improvement: string;
  }): Promise<{ review: CreatorReview; apiResult: ApiSubmitResponse }> => {
    // 1. Call Backend API
    const apiResult = await submitReviewApi(id, {
      rating,
      review: appreciation,
      positives: appreciation,
      negatives: improvement,
    });

    // 2. Derive tags dynamically based on content keywords
    const tags: string[] = [];
    const textLower = (appreciation + ' ' + improvement).toLowerCase();
    if (textLower.includes('communicat') || textLower.includes('responsive')) tags.push('Communication');
    if (textLower.includes('brief') || textLower.includes('clari') || textLower.includes('clear')) tags.push('Campaign Clarity');
    if (textLower.includes('pay') || textLower.includes('payout') || textLower.includes('compensat')) tags.push('Timely Payments');
    if (textLower.includes('support') || textLower.includes('team') || textLower.includes('help')) tags.push('Support');
    if (textLower.includes('profession') || textLower.includes('respect')) tags.push('Professionalism');
    if (tags.length === 0) tags.push('Smooth Collaboration');

    const currentDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    const existingIndex = reviews.findIndex((r) => r.id.toUpperCase() === id.toUpperCase());

    const newReview: CreatorReview = {
      id,
      creatorName,
      creatorCategory: 'Creator',
      creatorLocation: 'India',
      rating,
      appreciation,
      improvement,
      status: 'submitted',
      createdAt: currentDate,
      tags,
    };

    if (existingIndex >= 0) {
      setReviews((prev) => {
        const next = [...prev];
        next[existingIndex] = newReview;
        return next;
      });
    } else {
      setReviews((prev) => [newReview, ...prev]);
    }

    // Mark review request as submitted in local state
    setRequests((prev) =>
      prev.map((req) => (req.id.toUpperCase() === id.toUpperCase() ? { ...req, status: 'submitted' } : req))
    );

    return { review: newReview, apiResult };
  };

  const updateReviewStatus = (id: string, status: 'published' | 'rejected' | 'pending') => {
    const currentDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    setReviews((prev) =>
      prev.map((rev) => {
        if (rev.id.toUpperCase() === id.toUpperCase()) {
          return {
            ...rev,
            status,
            publishedAt: status === 'published' ? rev.publishedAt || currentDate : rev.publishedAt,
          };
        }
        return rev;
      })
    );
  };

  const deleteReview = (id: string) => {
    setReviews((prev) => prev.filter((r) => r.id.toUpperCase() !== id.toUpperCase()));
    setRequests((prev) => prev.filter((r) => r.id.toUpperCase() !== id.toUpperCase()));
  };

  const resetToMockData = () => {
    setReviews(INITIAL_REVIEWS);
    setRequests(INITIAL_REVIEW_REQUESTS);
    localStorage.removeItem(STORAGE_KEY_REVIEWS);
    localStorage.removeItem(STORAGE_KEY_REQUESTS);
  };

  return (
    <ReviewContext.Provider
      value={{
        reviews,
        requests,
        publishedReviews,
        pendingReviews,
        stats,
        getReviewRequest,
        getReviewById,
        validateReviewLink,
        submitReview,
        generateReviewLink,
        updateReviewStatus,
        deleteReview,
        resetToMockData,
        refreshPublishedReviews,
      }}
    >
      {children}
    </ReviewContext.Provider>
  );
};

export const useReviews = () => {
  const context = useContext(ReviewContext);
  if (!context) {
    throw new Error('useReviews must be used within a ReviewProvider');
  }
  return context;
};

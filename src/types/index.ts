export type ReviewStatus = 'pending' | 'submitted' | 'published' | 'rejected';

export interface CreatorReview {
  id: string;
  creatorName: string;
  creatorCategory: string;
  creatorLocation: string;
  creatorAvatar?: string;
  rating: number;
  appreciation: string;
  improvement: string;
  status: ReviewStatus;
  createdAt: string;
  publishedAt?: string;
  tags: string[];
  isFeatured?: boolean;
}

export interface ReviewRequest {
  id: string;
  creatorName: string;
  status: 'pending' | 'submitted';
  createdAt: string;
}

export interface StatsSummary {
  averageRating: number;
  totalReviews: number;
  pendingCount: number;
  publishedCount: number;
  rejectedCount: number;
  recommendPercentage: number;
}

export interface FilterState {
  rating: string; // 'all', '5', '4', '3', 'recent'
  status: string; // 'all', 'pending', 'published', 'rejected'
  search: string;
}

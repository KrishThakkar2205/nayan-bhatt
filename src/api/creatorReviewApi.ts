import { CreatorReview } from '../types';

// Base API URL configuration - can be configured via environment variable VITE_API_BASE_URL
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://api.influrunner.com';

export interface SubmitReviewPayload {
  rating: number;
  review?: string;
  positives?: string;
  negatives?: string;
}

export interface ValidationResponse {
  isValid: boolean;
  message: string;
  status: number;
}

export interface ApiSubmitResponse {
  success: boolean;
  message: string;
  status: number;
}

/**
 * 1. Validate Review Link (is review already submitted or not)
 * Endpoint: GET /creatorreview/validate/review/creator?review_id={review_id}
 */
export async function validateReviewLinkApi(reviewId: string): Promise<ValidationResponse> {
  try {
    const response = await fetch(`${BASE_URL}/creatorreview/validate/review/creator?review_id=${encodeURIComponent(reviewId)}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json, text/plain, */*',
      },
    });

    const text = await response.text();

    if (response.ok || response.status === 200) {
      return {
        isValid: true,
        message: text || 'Review is valid',
        status: response.status,
      };
    } else {
      return {
        isValid: false,
        message: text || 'Review not found or already submitted',
        status: response.status,
      };
    }
  } catch (error) {
    console.warn(`[validateReviewLinkApi] API unreachable (${error instanceof Error ? error.message : error}). Using fallback verification.`);
    return {
      isValid: false,
      message: 'Network error or backend server unreachable',
      status: 500,
    };
  }
}

/**
 * 2. Submit Review
 * Endpoint: POST /creatorreview/submit/review/creator?review_id={review_id}
 */
export async function submitReviewApi(
  reviewId: string,
  payload: SubmitReviewPayload
): Promise<ApiSubmitResponse> {
  try {
    const response = await fetch(`${BASE_URL}/creatorreview/submit/review/creator?review_id=${encodeURIComponent(reviewId)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json, text/plain, */*',
      },
      body: JSON.stringify({
        rating: payload.rating,
        review: payload.review || payload.positives || '',
        positives: payload.positives || payload.review || '',
        negatives: payload.negatives || '',
      }),
    });

    const text = await response.text();

    if (response.ok || response.status === 200) {
      return {
        success: true,
        message: text || 'Review submitted successfully',
        status: response.status,
      };
    } else {
      return {
        success: false,
        message: text || 'Failed to submit review',
        status: response.status,
      };
    }
  } catch (error) {
    console.warn(`[submitReviewApi] Backend error or server unreachable: ${error instanceof Error ? error.message : error}`);
    return {
      success: false,
      message: 'Network error submitting review to backend',
      status: 500,
    };
  }
}

/**
 * 3. Get Published Reviews
 * Endpoint: GET /creatorreview/get/review/publised
 */
export async function getPublishedReviewsApi(): Promise<CreatorReview[] | null> {
  try {
    const response = await fetch(`${BASE_URL}/creatorreview/get/review/publised`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      console.warn(`[getPublishedReviewsApi] HTTP error! Status: ${response.status}`);
      return null;
    }

    const data = await response.json();
    
    if (Array.isArray(data)) {
      // Normalize raw backend database fields into standard CreatorReview frontend model
      return data.map((item: any, index: number) => ({
        id: item.id || `IR-PUB-${index + 1}`,
        creatorName: item.creator_name || item.creatorName || item.name || 'Verified Creator',
        creatorCategory: item.creator_category || item.creatorCategory || item.category || 'Creator',
        creatorLocation: item.creator_location || item.creatorLocation || item.location || 'India',
        creatorAvatar: item.creator_avatar || item.creatorAvatar || item.avatar,
        rating: typeof item.rating === 'number' ? item.rating : 5,
        appreciation: item.positives || item.review || item.appreciation || '',
        improvement: item.negatives || item.improvement || '',
        status: 'published',
        createdAt: item.created_at || item.createdAt || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        publishedAt: item.published_at || item.publishedAt || item.submitted_at || item.submittedAt || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        tags: Array.isArray(item.tags) && item.tags.length > 0 ? item.tags : deriveTagsFromText(item.positives || item.review || item.appreciation || ''),
        isFeatured: Boolean(item.is_featured || item.isFeatured || index === 0),
      }));
    }

    return null;
  } catch (error) {
    console.warn(`[getPublishedReviewsApi] API unreachable: ${error instanceof Error ? error.message : error}. Using local state.`);
    return null;
  }
}

// Helper to derive tag categories from text
function deriveTagsFromText(text: string): string[] {
  const tags: string[] = [];
  const lower = text.toLowerCase();
  if (lower.includes('communicat') || lower.includes('responsive')) tags.push('Communication');
  if (lower.includes('brief') || lower.includes('clari') || lower.includes('clear')) tags.push('Campaign Clarity');
  if (lower.includes('pay') || lower.includes('payout') || lower.includes('compensat')) tags.push('Timely Payments');
  if (lower.includes('support') || lower.includes('team') || lower.includes('help')) tags.push('Support');
  if (lower.includes('profession') || lower.includes('respect')) tags.push('Professionalism');
  if (tags.length === 0) tags.push('Smooth Collaboration');
  return tags;
}

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BadgeCheck, AlertCircle, ShieldCheck, Loader2 } from 'lucide-react';
import { useReviews } from '../context/ReviewContext';
import { InfluRunnerLogo } from '../components/common/InfluRunnerLogo';
import { StarRating } from '../components/common/StarRating';
import { TextareaField } from '../components/submission/TextareaField';
import { SubmitButton } from '../components/submission/SubmitButton';
import { SuccessState } from '../components/submission/SuccessState';
import { RunningLineDecoration } from '../components/common/RunningLineDecoration';

export const ReviewSubmissionPage: React.FC = () => {
  const { reviewId } = useParams<{ reviewId: string }>();
  const { getReviewRequest, getReviewById, submitReview, validateReviewLink } = useReviews();

  const [rating, setRating] = useState<number>(0);
  const [appreciation, setAppreciation] = useState<string>('');
  const [improvement, setImprovement] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isValidating, setIsValidating] = useState<boolean>(true);
  const [apiValidationState, setApiValidationState] = useState<{
    isValid: boolean;
    isAlreadySubmitted: boolean;
    message: string;
  }>({
    isValid: true,
    isAlreadySubmitted: false,
    message: '',
  });

  // Look up local request or review for creator metadata fallback
  const request = reviewId ? getReviewRequest(reviewId) : undefined;
  const existingReview = reviewId ? getReviewById(reviewId) : undefined;

  // Derive creator name
  const creatorName =
    request?.creatorName ||
    existingReview?.creatorName ||
    'Creator';
  const firstName = creatorName ? creatorName.split(' ')[0] : 'Creator';

  // Validate review link via backend API on mount / reviewId change
  useEffect(() => {
    let isMounted = true;
    async function checkReviewValidity() {
      if (!reviewId) {
        if (isMounted) {
          setApiValidationState({ isValid: false, isAlreadySubmitted: false, message: 'Invalid Link' });
          setIsValidating(false);
        }
        return;
      }

      setIsValidating(true);
      const valRes = await validateReviewLink(reviewId);

      if (isMounted) {
        if (valRes.status === 200 && valRes.isValid) {
          setApiValidationState({ isValid: true, isAlreadySubmitted: false, message: valRes.message });
        } else {
          // If status is 404 or invalid, check if it was already submitted or non-existent
          const localReqSubmitted = request?.status === 'submitted' || !!existingReview;
          setApiValidationState({
            isValid: false,
            isAlreadySubmitted: localReqSubmitted || valRes.message.toLowerCase().includes('already'),
            message: valRes.message,
          });
        }
        setIsValidating(false);
      }
    }

    checkReviewValidity();

    return () => {
      isMounted = false;
    };
  }, [reviewId, request, existingReview]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating || !appreciation.trim() || !reviewId || isSubmitting) return;

    setIsSubmitting(true);

    try {
      await submitReview({
        id: reviewId,
        creatorName,
        rating,
        appreciation: appreciation.trim(),
        improvement: improvement.trim(),
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error('Error submitting review:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  // State 0: Loading / Validating link state
  if (isValidating) {
    return (
      <div className="min-h-screen bg-[#0F0F11] flex flex-col justify-between">
        <header className="p-4 sm:p-6 border-b border-white/10 max-w-7xl mx-auto w-full flex items-center justify-between">
          <InfluRunnerLogo showBadge="CREATOR FEEDBACK" href="/reviews" size="sm" />
        </header>

        <main className="max-w-xl mx-auto px-4 py-16 text-center w-full flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-[#E8500A]/10 border border-[#E8500A]/20 flex items-center justify-center text-[#E8500A]">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
          <h2 className="text-xl font-heading font-bold text-white">Validating Review Link...</h2>
          <p className="text-sm text-gray-400">Verifying review ID {reviewId} with InfluRunner servers</p>
        </main>

        <footer className="py-6 text-center text-xs text-gray-500 font-mono">
          InfluRunner © 2026 — Where Creators Run The Show
        </footer>
      </div>
    );
  }

  // State 1: Success screen after submitting in current session
  if (isSubmitted && creatorName) {
    return (
      <div className="min-h-screen bg-[#0F0F11] flex flex-col justify-between">
        <header className="p-4 sm:p-6 border-b border-white/10 max-w-7xl mx-auto w-full flex items-center justify-between">
          <InfluRunnerLogo showBadge="CREATOR FEEDBACK" href="/reviews" size="sm" />
        </header>

        <main className="max-w-3xl mx-auto px-3 sm:px-4 py-6 sm:py-8 w-full">
          <SuccessState creatorName={creatorName} />
        </main>

        <footer className="py-6 text-center text-xs text-gray-500 font-mono">
          InfluRunner © 2026 — Where Creators Run The Show
        </footer>
      </div>
    );
  }

  // State 2: Already submitted previously
  if (apiValidationState.isAlreadySubmitted) {
    return (
      <div className="min-h-screen bg-[#0F0F11] flex flex-col justify-between">
        <header className="p-4 sm:p-6 border-b border-white/10 max-w-7xl mx-auto w-full flex items-center justify-between">
          <InfluRunnerLogo showBadge="CREATOR FEEDBACK" href="/reviews" size="sm" />
        </header>

        <main className="max-w-xl mx-auto px-4 py-12 sm:py-16 text-center w-full">
          <div className="p-6 sm:p-12 rounded-3xl bg-[#141417] border border-[#E8500A]/30 shadow-2xl space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-[#E8500A]/10 border border-[#E8500A]/20 flex items-center justify-center text-[#E8500A] mx-auto">
              <ShieldCheck className="w-8 h-8" />
            </div>

            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-white">
              Review Already Submitted
            </h1>

            <p className="text-gray-300 text-sm sm:text-base">
              Thank you, <strong className="text-white">{creatorName}</strong>! You have already submitted your feedback for this link.
            </p>

            <div className="pt-4">
              <Link
                to="/reviews"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E8500A] text-white font-bold text-sm shadow-lg shadow-[#E8500A]/25"
              >
                <span>Visit Public Creator Reviews →</span>
              </Link>
            </div>
          </div>
        </main>

        <footer className="py-6 text-center text-xs text-gray-500 font-mono">
          InfluRunner © 2026 — Where Creators Run The Show
        </footer>
      </div>
    );
  }

  // State 3: Invalid or expired link
  if (!apiValidationState.isValid) {
    return (
      <div className="min-h-screen bg-[#0F0F11] flex flex-col justify-between">
        <header className="p-4 sm:p-6 border-b border-white/10 max-w-7xl mx-auto w-full flex items-center justify-between">
          <InfluRunnerLogo showBadge="CREATOR FEEDBACK" href="/reviews" size="sm" />
        </header>

        <main className="max-w-xl mx-auto px-4 py-12 sm:py-16 text-center w-full">
          <div className="p-6 sm:p-12 rounded-3xl bg-[#141417] border border-white/10 shadow-2xl space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 mx-auto">
              <AlertCircle className="w-8 h-8" />
            </div>

            <h1 className="font-heading font-bold text-2xl sm:text-3xl text-white">
              This review link isn't available.
            </h1>

            <p className="text-gray-400 text-sm leading-relaxed">
              The link may have expired, already been submitted, or doesn't exist.
            </p>

            <div className="pt-4">
              <Link
                to="/reviews"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E8500A] text-white font-bold text-sm shadow-lg shadow-[#E8500A]/25 hover:bg-[#ff5a13] transition-all"
              >
                <span>Visit InfluRunner →</span>
              </Link>
            </div>
          </div>
        </main>

        <footer className="py-6 text-center text-xs text-gray-500 font-mono">
          InfluRunner © 2026 — Where Creators Run The Show
        </footer>
      </div>
    );
  }

  // State 4: Active Submission Form
  const isSubmitDisabled = !rating || !appreciation.trim() || isSubmitting;

  return (
    <div className="min-h-screen bg-[#0F0F11] flex flex-col justify-between">
      {/* Top Header */}
      <header className="p-4 sm:p-6 border-b border-white/10 max-w-7xl mx-auto w-full flex items-center justify-between gap-2">
        <InfluRunnerLogo showBadge="CREATOR FEEDBACK" href="/reviews" size="sm" />
        <span className="text-[10px] sm:text-xs font-mono text-gray-400 bg-white/5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border border-white/10 shrink-0">
          ID: {reviewId}
        </span>
      </header>

      {/* Main Form Content */}
      <main className="max-w-2xl mx-auto px-3 sm:px-4 py-6 sm:py-12 w-full space-y-6 sm:space-y-10">
        {/* Dynamic Personal Greeting Banner */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-[#E8500A]/15 via-amber-500/10 to-transparent border border-[#E8500A]/30 text-center animate-fadeIn">
          <p className="font-heading font-extrabold text-sm sm:text-lg text-white">
            "{firstName}, we'd love to hear from you."
          </p>
        </div>

        {/* Hero Section */}
        <div className="text-center space-y-2 sm:space-y-3">
          <h1 className="font-heading font-black text-2xl sm:text-4xl md:text-5xl text-white tracking-tight">
            How was your experience?
          </h1>
          <p className="text-gray-400 text-sm sm:text-lg max-w-lg mx-auto">
            You worked with InfluRunner. Now we'd love to hear what you think.
          </p>

          {/* Verified Creator Badge */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
            <span className="font-heading font-extrabold text-white text-base sm:text-lg">{creatorName}</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#E8500A]/15 border border-[#E8500A]/30 text-[#E8500A] text-[11px] sm:text-xs font-semibold">
              <BadgeCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Verified Creator</span>
            </span>
          </div>
        </div>

        <RunningLineDecoration variant="horizontal" className="my-1 sm:my-2" />

        {/* Submission Form */}
        <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-10 bg-[#141417]/80 border border-white/10 p-4 sm:p-10 rounded-2xl sm:rounded-3xl shadow-2xl backdrop-blur-sm">
          {/* Question 1: Rating */}
          <div className="space-y-3 sm:space-y-4 text-center border-b border-white/10 pb-6 sm:pb-8">
            <h2 className="font-heading font-bold text-base sm:text-xl text-white">
              1. Rate your experience with InfluRunner for this collaboration <span className="text-[#E8500A]">*</span>
            </h2>

            <StarRating
              value={rating}
              onChange={(val) => setRating(val)}
              interactive={true}
              size="xl"
              showLabel={true}
              className="py-1 sm:py-2"
            />
          </div>

          {/* Question 2: Appreciation */}
          <div className="border-b border-white/10 pb-6 sm:pb-8">
            <TextareaField
              id="appreciation"
              heading="2. What did you appreciate about working with InfluRunner?"
              placeholder="Tell us what you liked about the experience..."
              value={appreciation}
              onChange={(val) => setAppreciation(val)}
              required={true}
              supportingExamples={[
                'Communication',
                'Campaign clarity',
                'Support',
                'Professionalism',
                'Payments',
                'Overall experience',
              ]}
            />
          </div>

          {/* Question 3: Improvement */}
          <div>
            <TextareaField
              id="improvement"
              heading="3. What can we improve?"
              placeholder="Be honest. Your feedback helps us improve."
              value={improvement}
              onChange={(val) => setImprovement(val)}
              required={false}
              supportingNote="This field is optional and treated as internal feedback to help us build a better platform."
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2 sm:pt-4 text-center">
            <SubmitButton disabled={isSubmitDisabled} label={isSubmitting ? "Submitting Review..." : "Share My Experience →"} />
          </div>
        </form>
      </main>

      {/* Footer */}
      <footer className="py-6 sm:py-8 text-center text-xs text-gray-500 font-mono border-t border-white/5">
        InfluRunner — Where Creators Run The Show
      </footer>
    </div>
  );
};

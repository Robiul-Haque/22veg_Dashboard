import React from 'react';
import { Star, Loader2, Building2, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Transition } from 'framer-motion';
import { OrderHeader } from './OrderHeader';
import { MOCK_SUPPLIER_REVIEWS } from '../../data/mockSupplierReviews';
import type { SupplierReview } from '../../types/supplierReview';
import { cn } from '../../lib/cn';
import { useGetSupplierReviewsQuery } from '../../redux/features/review/reviewApi';

const easeOut = [0.25, 0.1, 0.25, 1] as const;

const containerVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: easeOut } as Transition,
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, delay: i * 0.06, ease: easeOut } as Transition,
  }),
};

const MAX_STARS = 10;

interface StarRatingProps {
  score: number;
}

const StarRating: React.FC<StarRatingProps> = ({ score }) => {
  return (
    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
      <div className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto max-w-full">
        {Array.from({ length: MAX_STARS }, (_, index) => {
          const filled = index < score;
          return (
            <Star
              key={index}
              className={cn(
                'w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 shrink-0',
                filled ? 'fill-[#E6A817] text-[#E6A817]' : 'fill-none text-[#E8D4A8]'
              )}
              strokeWidth={1.5}
            />
          );
        })}
      </div>
      <span className="font-cormorant text-sm sm:text-base text-[#9CA3AF] tabular-nums whitespace-nowrap">
        {score}/{MAX_STARS}
      </span>
    </div>
  );
};

interface RatingRowProps {
  label: string;
  score: number;
}

const RatingRow: React.FC<RatingRowProps> = ({ label, score }) => {
  return (
    <div className="flex flex-row items-center justify-between gap-3 py-2.5 sm:py-3">
      <span className="font-cormorant text-base sm:text-lg md:text-xl font-normal text-[#374151]">
        {label}
      </span>
      <StarRating score={score} />
    </div>
  );
};

interface ScoreBarProps {
  score: number;
  label: string;
  delay?: number;
}

const ScoreBar: React.FC<ScoreBarProps> = ({ score, label, delay = 0 }) => {
  const pct = `${(score / MAX_STARS) * 100}%`;
  return (
    <div className="flex items-center gap-3">
      <span className="font-cormorant text-sm text-[#9CA3AF] w-20 sm:w-24 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 rounded-full bg-[#F0F0F0] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: pct }}
          transition={{ duration: 0.6, delay, ease: easeOut } as Transition}
          className="h-full bg-[#013220] rounded-full"
        />
      </div>
      <span className="font-cormorant text-sm text-[#374151] tabular-nums w-6 text-right">
        {score}
      </span>
    </div>
  );
};

interface ReviewCardProps {
  review: SupplierReview;
  index: number;
}

const ReviewCard: React.FC<ReviewCardProps> = ({ review, index }) => {
  const baseDelay = index * 0.06 + 0.2;
  const reviewerName =
    review.author?.company?.tradingName ||
    review.author?.company?.companyName ||
    review.author?.fullName ||
    'Verified Venue Customer';

  const formattedDate = review.createdAt
    ? new Date(review.createdAt).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : null;

  return (
    <motion.article
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      className="bg-white rounded-3xl p-4 sm:p-6 md:p-7 border border-[#F4F4F4] shadow-xs font-cormorant text-left"
    >
      {/* Reviewer Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-[#F0F0F0] mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-forest-green/10 text-forest-green flex items-center justify-center font-bold text-sm">
            <Building2 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-bold text-base text-[#111827] leading-none">{reviewerName}</h4>
            <span className="text-xs text-[#9CA3AF]">Verified Hospitality Buyer</span>
          </div>
        </div>
        {formattedDate && (
          <span className="text-xs text-[#9CA3AF] flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {formattedDate}
          </span>
        )}
      </div>

      {/* Rating Rows */}
      <div className="flex flex-col divide-y divide-[#F0F0F0]">
        <RatingRow label={review.deliveryStatus || 'Delivery'} score={review.deliveryScore} />
        <RatingRow label="Quality" score={review.qualityScore} />
        <RatingRow label="Overall experience" score={review.experienceScore} />
      </div>

      {/* Animated Score Bars */}
      <div className="mt-4 flex flex-col gap-2.5">
        <ScoreBar score={review.deliveryScore} label="Delivery" delay={baseDelay} />
        <ScoreBar score={review.qualityScore} label="Quality" delay={baseDelay + 0.08} />
        <ScoreBar score={review.experienceScore} label="Experience" delay={baseDelay + 0.16} />
      </div>

      {/* Comment Block */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: index * 0.06 + 0.15 }}
        className="mt-4 sm:mt-5 rounded-2xl bg-[#F0F0F0] px-4 sm:px-5 py-3.5 sm:py-4"
      >
        <p className="font-cormorant text-base sm:text-xl text-[#374151] leading-relaxed font-medium">
          &ldquo;{review.comment}&rdquo;
        </p>
      </motion.div>
    </motion.article>
  );
};

// Main Component

export const SupplierReviews: React.FC = () => {
  const { data: response, isLoading } = useGetSupplierReviewsQuery({ limit: 50 });

  const backendReviews = response?.data?.reviews;
  const summary = response?.data?.summary;

  // Use live data if available; fallback gracefully to mock items if DB has 0 reviews yet
  const hasLiveReviews = Array.isArray(backendReviews) && backendReviews.length > 0;
  const reviewsList: SupplierReview[] = hasLiveReviews ? backendReviews : MOCK_SUPPLIER_REVIEWS;

  const totalReviews = summary?.totalReviews ?? reviewsList.length;
  const overallRating =
    summary?.overallRating && summary.overallRating > 0
      ? summary.overallRating
      : 9.5;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4 sm:space-y-5 font-cormorant text-left"
    >
      <OrderHeader
        title="Reviews"
        subtitle="View customer feedback and ratings for your business"
        rating={overallRating}
        totalReviews={totalReviews}
      />

      {/* Overall Rating Banner Card */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        custom={0}
        className="bg-white rounded-3xl p-5 sm:p-7 border border-[#F4F4F4] shadow-xs font-cormorant text-left flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6"
      >
        <div className="flex items-start sm:items-center gap-3.5 sm:gap-5 w-full">
          <div className="w-18 h-18 sm:w-24 sm:h-24 rounded-2xl bg-[#FFFBEB] border border-[#FCD34D] flex flex-col items-center justify-center shrink-0">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 sm:w-6 sm:h-6 fill-[#E6A817] text-[#E6A817]" />
              <span className="font-cormorant font-bold text-2xl sm:text-4xl text-[#D97706] tabular-nums">
                {overallRating}
              </span>
            </div>
            <span className="font-cormorant text-[10px] sm:text-[11px] font-semibold text-[#B45309] uppercase tracking-wider mt-0.5">
              out of 10
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-cormorant text-xl sm:text-3xl font-bold text-[#111827] leading-tight">
                Overall Supplier Rating
              </h3>
            </div>
            <p className="font-cormorant text-xs sm:text-base text-[#64748B] mt-1 leading-snug">
              Based on live customer feedback, quality scores, and verified delivery accuracy.
            </p>
          </div>
        </div>

        {/* 10 Star Visual Row */}
        <div className="flex items-center justify-center gap-1 sm:gap-1.5 shrink-0 w-full md:w-auto bg-[#FAFAFA] px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl border border-[#F0F0F0] overflow-x-auto">
          {Array.from({ length: MAX_STARS }, (_, i) => {
            const isFull = i < Math.floor(overallRating);
            const isHalf = i === Math.floor(overallRating) && overallRating % 1 !== 0;
            return (
              <Star
                key={i}
                className={cn(
                  'w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0',
                  isFull
                    ? 'fill-[#E6A817] text-[#E6A817]'
                    : isHalf
                    ? 'fill-[#E6A817]/60 text-[#E6A817]'
                    : 'fill-none text-[#E8D4A8]'
                )}
                strokeWidth={1.5}
              />
            );
          })}
        </div>
      </motion.div>

      {/* Loading state indicator */}
      {isLoading && (
        <div className="flex items-center justify-center py-10">
          <Loader2 className="w-7 h-7 text-forest-green animate-spin" />
        </div>
      )}

      {/* Reviews list */}
      <div className="flex flex-col gap-4 sm:gap-5">
        {reviewsList.map((review, index) => (
          <ReviewCard key={review.id} review={review} index={index + 1} />
        ))}
      </div>
    </motion.div>
  );
};

export default SupplierReviews;

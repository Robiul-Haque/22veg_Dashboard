import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X, MessageSquare, CheckCircle2, ShieldCheck } from 'lucide-react';

export interface OrderRatings {
  deliveryOnTime: number;
  qualityOfProducts: number;
  overallExperience: number;
}

interface RateOrderModalProps {
  isOpen: boolean;
  orderId: string;
  supplierName: string;
  onClose: () => void;
  onSubmit: (ratings: OrderRatings, comment: string) => void;
}

interface CategoryConfig {
  key: keyof OrderRatings;
  label: string;
}

const RATING_CATEGORIES: CategoryConfig[] = [
  { key: 'deliveryOnTime', label: 'Delivery on time' },
  { key: 'qualityOfProducts', label: 'Quality of products' },
  { key: 'overallExperience', label: 'Overall experience' },
];

export const RateOrderModal: React.FC<RateOrderModalProps> = ({ isOpen, orderId, supplierName, onClose, onSubmit }) => {
  const [ratings, setRatings] = useState<OrderRatings>({
    deliveryOnTime: 10,
    qualityOfProducts: 10,
    overallExperience: 10,
  });

  const [hoverRatings, setHoverRatings] = useState<Record<keyof OrderRatings, number>>({
    deliveryOnTime: 0,
    qualityOfProducts: 0,
    overallExperience: 0,
  });

  const [comment, setComment] = useState("");

  const handleRatingChange = (key: keyof OrderRatings, value: number) => {
    setRatings(prev => ({ ...prev, [key]: value }));
  };

  const handleHoverChange = (key: keyof OrderRatings, value: number) => {
    setHoverRatings(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(ratings, comment);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 font-cormorant overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-[#ECECEC] text-left relative overflow-hidden font-cormorant my-8"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              type="button"
              className="absolute top-5 right-5 text-gray-400 hover:text-[#013220] transition p-1.5 rounded-full hover:bg-[#F6F7F4] cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex flex-col gap-1 mb-4 pr-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#013220] font-cormorant tracking-tight">
                Confirm and Rate
              </h3>
              <p className="text-sm text-[#475569] font-medium font-cormorant">
                Order <span className="font-semibold text-[#013220]">{orderId}</span> • <span className="font-semibold text-[#013220]">{supplierName}</span>
              </p>
            </div>

            {/* Anonymous Review Banner */}
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 mb-5 rounded-xl bg-[#F0F5F2] border border-[#D1E2D7] text-xs sm:text-sm text-[#013220] font-medium font-cormorant">
              <ShieldCheck className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-[#013220] shrink-0" />
              <span>Your review is anonymous and helps suppliers improve service quality.</span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Three Rating Categories */}
              <div className="flex flex-col gap-3.5 bg-[#F6F7F4] p-4 sm:p-5 rounded-2xl border border-[#DEE4DF]">
                {RATING_CATEGORIES.map((category) => {
                  const currentScore = hoverRatings[category.key] || ratings[category.key];

                  return (
                    <div
                      key={category.key}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 pb-3.5 last:pb-0 border-b border-[#DEE4DF]/60 last:border-b-0"
                    >
                      <div className="flex flex-col">
                        <span className="text-base font-semibold text-[#013220] font-cormorant">
                          {category.label}
                        </span>
                      </div>

                      {/* 10-Star Rating */}
                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        <div className="flex items-center gap-0.5 sm:gap-1">
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => {
                            const active = currentScore >= star;
                            return (
                              <button
                                key={star}
                                type="button"
                                onMouseEnter={() => handleHoverChange(category.key, star)}
                                onMouseLeave={() => handleHoverChange(category.key, 0)}
                                onClick={() => handleRatingChange(category.key, star)}
                                className="p-0.5 transition-transform hover:scale-120 cursor-pointer focus:outline-none"
                                aria-label={`Rate ${star} out of 10 for ${category.label}`}
                              >
                                <Star
                                  className={`w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 transition-colors ${active
                                    ? "fill-[#013220] text-[#013220]"
                                    : "fill-transparent text-[#CBD5E1] hover:text-[#013220]/60"
                                    }`}
                                  strokeWidth={1.5}
                                />
                              </button>
                            );
                          })}
                        </div>
                        <span className="text-xs font-bold text-[#013220] font-cormorant tabular-nums min-w-13 text-right ml-1">
                          {currentScore} / 10
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Comment (optional) Section */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#013220] font-cormorant flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-[#013220]" />
                  <span>Comment (optional)</span>
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share any comments or feedback about this order..."
                  rows={3}
                  className="w-full rounded-xl border border-[#DEE4DF] bg-white p-3 text-sm text-[#0F172A] placeholder-[#9CA3AF] outline-none focus:border-[#013220] focus:ring-1 focus:ring-[#013220] font-cormorant transition resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl border border-[#DEE4DF] text-[#013220] text-sm font-semibold hover:bg-[#F6F7F4] transition cursor-pointer font-cormorant"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#013220] hover:bg-[#002214] text-white text-sm font-semibold shadow-sm transition cursor-pointer flex items-center gap-2 font-cormorant"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Confirm and Rate</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default RateOrderModal;
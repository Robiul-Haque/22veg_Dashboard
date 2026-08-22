import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X, Check, ThumbsUp, MessageSquare } from 'lucide-react';

interface RateOrderModalProps {
  isOpen: boolean;
  orderId: string;
  supplierName: string;
  onClose: () => void;
  onSubmit: (rating: number, feedback: string, tags: string[]) => void;
}

const QUICK_TAGS = [
  "Great Produce",
  "On-Time Delivery",
  "Accurate Items",
  "Well Packaged",
  "Fresh Quality",
  "Great Communication",
];

const RATING_DESCRIPTIONS: Record<number, string> = {
  10: "⭐ 10/10 - Exceptional - Highly Recommended",
  9: "⭐ 9/10 - Excellent Quality & Service",
  8: "⭐ 8/10 - Very Good",
  7: "👍 7/10 - Good Experience",
  6: "👍 6/10 - Above Average",
  5: "👌 5/10 - Satisfactory",
  4: "⚠️ 4/10 - Below Average",
  3: "⚠️ 3/10 - Needs Improvement",
  2: "❌ 2/10 - Poor Experience",
  1: "❌ 1/10 - Unacceptable",
};

export const RateOrderModal: React.FC<RateOrderModalProps> = ({
  isOpen,
  orderId,
  supplierName,
  onClose,
  onSubmit,
}) => {
  const [rating, setRating] = useState<number>(10);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [feedback, setFeedback] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>(["Great Produce", "On-Time Delivery"]);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(rating, feedback, selectedTags);
  };

  const currentScore = hoverRating || rating;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 font-cormorant">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-[#ECECEC] text-left relative overflow-hidden font-cormorant"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-gray-400 hover:text-[#013220] transition p-1.5 rounded-full hover:bg-[#F6F7F4] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex flex-col gap-1 mb-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#013220] font-cormorant">
                Rate & Review Supplier
              </h3>
              <p className="text-sm text-[#475569] font-medium font-cormorant">
                Order <span className="font-semibold text-[#013220]">{orderId}</span> from <span className="font-semibold text-[#013220]">{supplierName}</span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* 10-Star Rating */}
              <div className="flex flex-col items-center gap-2.5 bg-[#F6F7F4] p-5 rounded-2xl border border-[#DEE4DF]">
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#475569] font-cormorant">
                    Overall Supplier Rating
                  </span>
                  <span className="text-sm font-bold text-[#013220] font-cormorant tabular-nums">
                    {currentScore} / 10
                  </span>
                </div>
                <div className="flex items-center justify-center gap-1 sm:gap-1.5 my-1 w-full flex-wrap sm:flex-nowrap">
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((star) => {
                    const active = currentScore >= star;
                    return (
                      <button
                        key={star}
                        type="button"
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setRating(star)}
                        className="p-0.5 sm:p-1 transition-transform hover:scale-115 cursor-pointer focus:outline-none"
                        aria-label={`Rate ${star} out of 10`}
                      >
                        <Star
                          className={`w-6 h-6 sm:w-7 sm:h-7 transition-colors ${
                            active
                              ? "fill-[#013220] text-[#013220]"
                              : "fill-transparent text-[#CBD5E1] hover:text-[#013220]/60"
                          }`}
                          strokeWidth={1.5}
                        />
                      </button>
                    );
                  })}
                </div>
                <span className="text-sm font-semibold text-[#013220] font-cormorant text-center mt-1">
                  {RATING_DESCRIPTIONS[currentScore] || `${currentScore} / 10`}
                </span>
              </div>

              {/* Quick Experience Tags */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#013220] font-cormorant">
                  What went well? (Optional)
                </label>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TAGS.map((tag) => {
                    const isSelected = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleTag(tag)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-medium font-cormorant transition cursor-pointer flex items-center gap-1.5 border ${
                          isSelected
                            ? "bg-[#013220] text-white border-[#013220]"
                            : "bg-[#FAFAFA] text-[#475569] border-[#E5E7EB] hover:border-[#013220]/30 hover:bg-[#F6F7F4]"
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                        <span>{tag}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Feedback / Note */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-[#013220] font-cormorant flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-[#475569]" />
                  <span>Comments or Notes</span>
                </label>
                <textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Share any details about produce quality, packaging, or delivery..."
                  rows={3}
                  className="w-full rounded-xl border border-[#DEE4DF] bg-white p-3 text-sm text-[#0F172A] placeholder-[#9CA3AF] outline-none focus:border-[#013220] focus:ring-1 focus:ring-[#013220] font-cormorant transition"
                />
              </div>

              {/* Buttons */}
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
                  <ThumbsUp className="w-4 h-4" />
                  <span>Submit Rating & Confirm</span>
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


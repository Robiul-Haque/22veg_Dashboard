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
];

export const RateOrderModal: React.FC<RateOrderModalProps> = ({
  isOpen,
  orderId,
  supplierName,
  onClose,
  onSubmit,
}) => {
  const [rating, setRating] = useState<number>(5);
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

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 font-cormorant">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-[#ECECEC] text-left relative overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 transition p-1.5 rounded-full hover:bg-gray-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header */}
          <div className="flex flex-col gap-1 mb-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0A0A0A] font-cormorant">
              Rate & Review Supplier
            </h3>
            <p className="text-sm text-[#64748B] font-medium">
              Order <span className="font-semibold text-[#0A0A0A]">{orderId}</span> from <span className="font-semibold text-[#013220]">{supplierName}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            {/* Star Rating */}
            <div className="flex flex-col items-center gap-2 bg-[#F9FAFB] p-5 rounded-2xl border border-[#F0F0F0]">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Overall Supplier Rating
              </span>
              <div className="flex items-center gap-2 my-1">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = (hoverRating || rating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="p-1 transition-transform hover:scale-110 cursor-pointer focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          active
                            ? "fill-[#F59E0B] text-[#F59E0B]"
                            : "fill-gray-100 text-gray-300"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="text-sm font-semibold text-[#013220]">
                {rating === 5 && "⭐ Excellent - Highly Recommended"}
                {rating === 4 && "👍 Very Good"}
                {rating === 3 && "👌 Satisfactory"}
                {rating === 2 && "⚠️ Needs Improvement"}
                {rating === 1 && "❌ Poor Experience"}
              </span>
            </div>

            {/* Quick Experience Tags */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-[#374151]">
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
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer flex items-center gap-1.5 border ${
                        isSelected
                          ? "bg-[#013220] text-white border-[#013220]"
                          : "bg-gray-50 text-[#4B5563] border-gray-200 hover:border-gray-300"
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
              <label className="text-sm font-semibold text-[#374151] flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-[#64748B]" />
                <span>Comments or Notes</span>
              </label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Share any details about produce quality, packaging, or delivery..."
                rows={3}
                className="w-full rounded-xl border border-[#E5E7EB] bg-white p-3 text-sm text-[#0A0A0A] placeholder-[#9CA3AF] outline-none focus:border-[#013220] focus:ring-1 focus:ring-[#013220] font-cormorant transition"
              />
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-semibold hover:bg-gray-50 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#013220] hover:bg-[#002214] text-white text-sm font-semibold shadow-sm transition cursor-pointer flex items-center gap-2"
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

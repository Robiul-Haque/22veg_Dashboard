"use client";

import React from "react";
import { X, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";
import type { CreditRequestDetail } from "../../types/creditRequest";

// ─── Animation constants ──────────────────────────────────────────────────────

const ease = [0.22, 1, 0.36, 1] as const;

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } as Transition },
  exit:   { opacity: 0, transition: { duration: 0.18 } as Transition },
};

const panelVariants = {
  hidden:  { opacity: 0, scale: 0.96, y: 12 },
  visible: {
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.22, ease } as Transition,
  },
  exit: {
    opacity: 0, scale: 0.97, y: 8,
    transition: { duration: 0.18, ease } as Transition,
  },
};

const rowVariants = {
  hidden:  { opacity: 0, y: 6 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.16, delay: i * 0.05, ease } as Transition,
  }),
};

// ─── Props ────────────────────────────────────────────────────────────────────

interface CreditNoteReviewModalProps {
  isOpen: boolean;
  detail: CreditRequestDetail;
  onClose: () => void;
  onDispute: () => void;
  onApprove: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export const CreditNoteReviewModal: React.FC<CreditNoteReviewModalProps> = ({
  isOpen,
  detail,
  onClose,
  onDispute,
  onApprove,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="review-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-[2px]"
          onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
          aria-modal="true"
          role="dialog"
          aria-label="Credit Note Review"
        >
          <motion.div
            key="review-panel"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden font-cormorant"
          >
            {/* ── Header ──────────────────────────────────────────────────── */}
            <div className="flex items-center justify-between px-5 sm:px-6 pt-5 pb-4 border-b border-[#F0F0F0]">
              <h2 className="font-cormorant text-lg sm:text-xl font-semibold text-[#0A0A0A]">
                Credit Note
              </h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                onClick={onClose}
                aria-label="Close modal"
                className="w-7 h-7 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] flex items-center justify-center text-[#6B7280] transition cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </motion.button>
            </div>

            {/* ── Body ────────────────────────────────────────────────────── */}
            <div className="px-5 sm:px-6 py-5 flex flex-col gap-5 max-h-[70vh] overflow-y-auto">

              {/* Info banner */}
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.05 }}
                className="flex items-start gap-3 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-3"
              >
                <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <p className="font-cormorant text-sm text-[#1D4ED8] leading-relaxed">
                  You can submit a dispute or to confirm the optional details of the
                  transaction. Anything they may be incorrect and raise this too.
                </p>
              </motion.div>

              {/* Items marked for credit */}
              <div className="flex flex-col gap-3">
                <h3 className="font-cormorant text-sm font-semibold text-[#374151] uppercase tracking-wide">
                  Items Marked For Credit
                </h3>

                <div className="flex flex-col gap-0">
                  {detail.lineItems.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      custom={idx}
                      variants={rowVariants}
                      initial="hidden"
                      animate="visible"
                      className={cn(
                        "flex items-center justify-between gap-3 py-3.5",
                        idx < detail.lineItems.length - 1 && "border-b border-[#F0F0F0]"
                      )}
                    >
                      {/* Left: description + category badge */}
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <span className="font-cormorant text-sm sm:text-base text-[#374151] leading-tight">
                          {item.description}
                        </span>
                        {item.category && (
                          <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] font-cormorant text-xs font-medium border border-[#BBF7D0]">
                            {item.category}
                          </span>
                        )}
                      </div>

                      {/* Right: amount */}
                      <span className="shrink-0 font-cormorant text-sm sm:text-base text-[#374151] tabular-nums whitespace-nowrap">
                        {item.netAmount}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Total Refund row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: 0.2 }}
                className="flex items-center justify-between pt-3 border-t-2 border-[#0A0A0A]"
              >
                <span className="font-cormorant text-base sm:text-lg font-semibold text-[#0A0A0A]">
                  Total Refund
                </span>
                <span className="font-cormorant text-base sm:text-lg font-semibold text-[#0A0A0A] tabular-nums">
                  {detail.creditNoteTotal}
                </span>
              </motion.div>
            </div>

            {/* ── Footer actions ───────────────────────────────────────────── */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 px-5 sm:px-6 pb-5 pt-1">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                onClick={onDispute}
                className={cn(
                  "flex-1 sm:flex-none px-5 py-2.5 rounded-lg",
                  "font-cormorant text-sm sm:text-base font-medium",
                  "border border-[#E5E7EB] bg-white text-[#374151]",
                  "hover:border-[#013220] hover:text-[#013220] hover:bg-[#F0F7F4]",
                  "transition-all duration-200 cursor-pointer"
                )}
              >
                Dispute
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                onClick={onApprove}
                className={cn(
                  "flex-1 sm:flex-none px-5 py-2.5 rounded-lg",
                  "font-cormorant text-sm sm:text-base font-semibold",
                  "bg-[#013220] text-white",
                  "hover:bg-[#002214] transition-colors duration-200 cursor-pointer"
                )}
              >
                Approve and Raise Note
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CreditNoteReviewModal;

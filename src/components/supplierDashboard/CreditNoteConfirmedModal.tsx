"use client";

import React from "react";
import { X, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";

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

// ─── Props ────────────────────────────────────────────────────────────────────

interface CreditNoteConfirmedModalProps {
  isOpen: boolean;
  venueName?: string;
  clientEmail?: string;
  onClose: () => void;
  onBackToDashboard: () => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export const CreditNoteConfirmedModal: React.FC<CreditNoteConfirmedModalProps> = ({
  isOpen,
  venueName = "The Grand Hotel",
  clientEmail = "contact@thegrandhotel.com",
  onClose,
  onBackToDashboard,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="confirmed-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-[2px]"
          onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
          aria-modal="true"
          role="dialog"
          aria-label="Credit Note Confirmed"
        >
          <motion.div
            key="confirmed-panel"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden font-cormorant"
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
            <div className="px-5 sm:px-6 py-5 flex flex-col gap-5">

              {/* Yellow warning banner */}
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.06 }}
                className="flex items-start gap-3 rounded-xl bg-[#FFFBEB] border border-[#FDE68A] px-4 py-3.5"
              >
                <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                <p className="font-cormorant text-sm sm:text-base text-[#92400E] leading-relaxed">
                  Please email{" "}
                  <span className="font-semibold text-[#0A0A0A]">{venueName}</span>{" "}
                  on{" "}
                  <span className="font-semibold text-[#013220]">{clientEmail}</span>
                  {". "}
                  Disputed orders can take up to 10 business days to be fulfilled or
                  cancelled.
                </p>
              </motion.div>

              {/* Back to Dashboard button */}
              <motion.button
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, delay: 0.12 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onBackToDashboard}
                className={cn(
                  "w-full py-2.5 rounded-lg",
                  "font-cormorant text-sm sm:text-base font-semibold text-white",
                  "bg-[#013220] hover:bg-[#002214]",
                  "transition-colors duration-200 cursor-pointer"
                )}
              >
                Back to Dashboard
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CreditNoteConfirmedModal;

"use client";

import React, { useState } from "react";
import { ShoppingCart, Eye, ShieldAlert, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";
import { OrderHeader } from "./OrderHeader";
import { CreditRequestDetailView } from "./CreditRequestDetail";
import useCreditRequests from "../../hooks/useCreditRequests";
import type { CreditRequest, CreditRequestStatus } from "../../types/creditRequest";

// ─── Easing constant (matches project-wide pattern) ──────────────────────────

const ease = [0.25, 0.1, 0.25, 1] as const;

// ─── Animation variants ───────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease } as Transition,
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2, ease } as Transition,
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, delay: i * 0.05, ease } as Transition,
  }),
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.14 } as Transition,
  },
};

// ─── Status badge config ──────────────────────────────────────────────────────

interface BadgeConfig {
  bg: string;
  text: string;
  border: string;
}

function getBadgeConfig(status: CreditRequestStatus): BadgeConfig {
  switch (status) {
    case "Review Credit Request":
      return { bg: "bg-[#FFF4E5]", text: "text-[#D97706]", border: "border-[#FBBF24]" };
    case "Credit Rejected":
      return { bg: "bg-[#FFF0F0]", text: "text-[#E03137]", border: "border-[#F3ADAF]" };
    case "Credit Note created":
      return { bg: "bg-[#EAF2FD]", text: "text-[#2F78EE]", border: "border-[#ACC9F8]" };
  }
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

interface StatusBadgeProps {
  status: CreditRequestStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const { bg, text, border } = getBadgeConfig(status);
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-md border px-3 py-1",
        "font-cormorant text-sm font-medium leading-5 select-none",
        bg, text, border
      )}
    >
      {status}
    </span>
  );
};

// ─── Tab Button ───────────────────────────────────────────────────────────────

interface TabButtonProps {
  id: string;
  label: string;
  active: boolean;
  onClick: () => void;
}

const TabButton: React.FC<TabButtonProps> = ({ id, label, active, onClick }) => (
  <motion.button
    key={id}
    whileTap={{ scale: 0.97 }}
    transition={{ type: "spring", stiffness: 500, damping: 20 }}
    onClick={onClick}
    aria-pressed={active}
    className={cn(
      "px-4 py-2 rounded-full",
      "font-cormorant text-xs sm:text-sm font-medium",
      "transition-all duration-200 cursor-pointer whitespace-nowrap select-none",
      active
        ? "bg-forest-green text-white shadow-xs font-semibold"
        : "text-[#64748B] hover:text-forest-green hover:bg-white/60"
    )}
  >
    {label}
  </motion.button>
);

// ─── Request Row ──────────────────────────────────────────────────────────────

interface RequestRowProps {
  request: CreditRequest;
  index: number;
  isLast: boolean;
  onView: (request: CreditRequest) => void;
}

const RequestRow: React.FC<RequestRowProps> = ({ request, index, isLast, onView }) => (
  <motion.div
    custom={index}
    variants={rowVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
    layout
    className={cn(
      "flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6",
      "px-5 sm:px-6 py-5",
      "transition-colors duration-150 hover:bg-[#FAFAFA] group",
      !isLast && "border-b border-[#F0F0F0]"
    )}
  >
    {/* Avatar + order info */}
    <div className="flex items-center gap-4 flex-1 min-w-0">
      <div className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#013220] flex items-center justify-center">
        <ShoppingCart className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-white" />
      </div>

      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="font-cormorant text-lg sm:text-xl font-semibold text-[#0A0A0A] leading-tight tabular-nums">
          {request.orderNumber}
        </span>
        <div className="flex flex-wrap items-center gap-1 font-cormorant text-sm text-[#9CA3AF]">
          <span>{request.date}</span>
          <span className="text-[#D1D5DB]">•</span>
          <span>{request.itemsCount} items</span>
          <span className="text-[#D1D5DB]">•</span>
          <span>{request.clientName}</span>
        </div>
      </div>
    </div>

    {/* Right: amount + badge + view */}
    <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-5 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-[#F0F0F0]">
      <span className="font-cormorant text-base sm:text-lg text-[#374151] tabular-nums whitespace-nowrap">
        {request.amount}
      </span>

      <StatusBadge status={request.status} />

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 500, damping: 20 }}
        onClick={() => onView(request)}
        className="flex items-center gap-1.5 font-cormorant text-sm sm:text-base text-[#374151] hover:text-[#013220] transition-colors cursor-pointer whitespace-nowrap"
        aria-label={`View credit request ${request.orderNumber}`}
      >
        <Eye className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" />
        <span>View</span>
      </motion.button>
    </div>
  </motion.div>
);

// ─── Empty State ──────────────────────────────────────────────────────────────

const EmptyState: React.FC = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.2 }}
    className="flex flex-col items-center justify-center py-16 text-center"
  >
    <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center mb-3">
      <ShieldAlert className="w-6 h-6 text-[#9CA3AF]" />
    </div>
    <p className="font-cormorant text-xl font-medium text-[#374151]">
      No credit requests found
    </p>
    <p className="font-cormorant text-base text-[#9CA3AF] mt-1">
      There are no requests matching this filter.
    </p>
  </motion.div>
);

// ─── Pagination ───────────────────────────────────────────────────────────────

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const CreditPagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onChange }) => {
  const getPages = (): (number | "...")[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, "...", totalPages];
    if (currentPage >= totalPages - 3)
      return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  };

  const btnSpring: Transition = { type: "spring", stiffness: 500, damping: 20 };

  return (
    <nav className="flex items-center justify-center gap-1.5 sm:gap-2" aria-label="Credit requests pagination">
      <motion.button
        whileHover={{ scale: currentPage > 1 ? 1.08 : 1 }}
        whileTap={{ scale: currentPage > 1 ? 0.94 : 1 }}
        transition={btnSpring}
        onClick={() => onChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className={cn(
          "w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border transition-all duration-200",
          currentPage === 1
            ? "border-[#E5E7EB] bg-white text-[#9CA3AF] opacity-50 cursor-not-allowed"
            : "border-[#E5E7EB] bg-white text-[#363B54] hover:border-[#013220] hover:bg-[#F0F7F4] cursor-pointer"
        )}
      >
        <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </motion.button>

      {getPages().map((p, idx) =>
        p === "..." ? (
          <span key={`ellipsis-${idx}`} className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center font-cormorant text-sm text-[#9CA3AF]">
            ...
          </span>
        ) : (
          <motion.button
            key={p}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={btnSpring}
            onClick={() => onChange(Number(p))}
            aria-current={p === currentPage ? "page" : undefined}
            className={cn(
              "w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center",
              "font-cormorant text-sm font-medium border transition-all duration-200 cursor-pointer select-none",
              p === currentPage
                ? "bg-[#013220] border-[#013220] text-white shadow-sm"
                : "border-[#E5E7EB] bg-white text-[#363B54] hover:border-[#013220] hover:bg-[#F0F7F4]"
            )}
          >
            {p}
          </motion.button>
        )
      )}

      <motion.button
        whileHover={{ scale: currentPage < totalPages ? 1.08 : 1 }}
        whileTap={{ scale: currentPage < totalPages ? 0.94 : 1 }}
        transition={btnSpring}
        onClick={() => onChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className={cn(
          "w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center border transition-all duration-200",
          currentPage === totalPages
            ? "border-[#E5E7EB] bg-white text-[#9CA3AF] opacity-50 cursor-not-allowed"
            : "border-[#E5E7EB] bg-white text-[#363B54] hover:border-[#013220] hover:bg-[#F0F7F4] cursor-pointer"
        )}
      >
        <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </motion.button>
    </nav>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

export const SupplierCreditRequests: React.FC = () => {
  const { tabs, activeTab, setActiveTab, requests, page, setPage, totalPages } =
    useCreditRequests();

  // Detail view state — mirrors SupplierOrders selectedOrder pattern
  const [selectedRequest, setSelectedRequest] = useState<CreditRequest | null>(null);

  return (
    <AnimatePresence mode="wait">
      {selectedRequest ? (
        // ── Detail view ──────────────────────────────────────────────────────
        <CreditRequestDetailView
          key="credit-detail"
          request={selectedRequest}
          onBack={() => setSelectedRequest(null)}
        />
      ) : (
        // ── List view ────────────────────────────────────────────────────────
        <motion.div
          key="credit-list"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="space-y-4 sm:space-y-5 font-cormorant text-left"
        >
          {/* Page Header */}
          <OrderHeader
            title="Credit Requests"
            subtitle="Manage orders from your clients"
          />

          {/* Tab Bar Card */}
          <section className="bg-white rounded-3xl border border-[#F4F4F4] shadow-xs px-4 sm:px-6 py-4">
            <div className="bg-[#F6F7F4] rounded-full p-1 sm:p-1.5 inline-flex flex-wrap items-center gap-1 sm:gap-1.5 border border-gray-100 overflow-x-auto max-w-full">
              {tabs.map((tab) => (
                <TabButton
                  key={tab.id}
                  id={tab.id}
                  label={tab.label}
                  active={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                />
              ))}
            </div>
          </section>

          {/* Requests List Card */}
          <section className="bg-white rounded-3xl border border-[#F4F4F4] shadow-xs overflow-hidden">
            <AnimatePresence mode="wait">
              {requests.length > 0 ? (
                <motion.div
                  key={activeTab + page}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  {requests.map((request, idx) => (
                    <RequestRow
                      key={request.id}
                      request={request}
                      index={idx}
                      isLast={idx === requests.length - 1}
                      onView={setSelectedRequest}
                    />
                  ))}
                </motion.div>
              ) : (
                <EmptyState key="empty" />
              )}
            </AnimatePresence>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-4 sm:px-6 py-5 border-t border-[#F0F0F0]">
                <CreditPagination
                  currentPage={page}
                  totalPages={totalPages}
                  onChange={setPage}
                />
              </div>
            )}
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SupplierCreditRequests;

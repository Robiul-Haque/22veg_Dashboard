"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Eye, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";
import { OrderHeader } from "./OrderHeader";
import { CreditRequestDetailView } from "./CreditRequestDetail";
import useCreditRequests from "../../hooks/useCreditRequests";
import type { CreditRequest, DisputeStatus } from "../../types/creditRequest";

// ─── Animation constants ──────────────────────────────────────────────────────

const ease = [0.25, 0.1, 0.25, 1] as const;

const containerVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25, ease } as Transition },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.2, ease } as Transition },
};

const rowVariants = {
  hidden:   { opacity: 0, y: 6 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.18, delay: i * 0.04, ease } as Transition,
  }),
  exit: { opacity: 0, transition: { duration: 0.12 } as Transition },
};

const btnSpring: Transition = { type: "spring", stiffness: 500, damping: 20 };

// ─── Dispute Status Badge ─────────────────────────────────────────────────────
// Matches screenshot exactly:
//   Pending       → amber border + amber text, white bg
//   Solved        → green border + green text, light green bg
//   Solved by Admin → green border + green text, white bg

const DISPUTE_BADGE: Record<
  DisputeStatus,
  { bg: string; text: string; border: string }
> = {
  Pending: {
    bg: "bg-white",
    text: "text-[#D97706]",
    border: "border-[#FCD34D]",
  },
  "Solved by Admin": {
    bg: "bg-white",
    text: "text-[#16A34A]",
    border: "border-[#86EFAC]",
  },
  Solved: {
    bg: "bg-[#F0FDF4]",
    text: "text-[#16A34A]",
    border: "border-[#86EFAC]",
  },
};

const DisputeBadge: React.FC<{ status: DisputeStatus }> = ({ status }) => {
  const { bg, text, border } = DISPUTE_BADGE[status];
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap",
        "rounded-full border px-4 py-1",
        "font-cormorant text-sm font-medium select-none",
        bg, text, border
      )}
    >
      {status}
    </span>
  );
};

// ─── Tab Buttons ──────────────────────────────────────────────────────────────
// Screenshot: simple border-outlined pills, active one has slightly darker border

const TabButton: React.FC<{
  id: string;
  label: string;
  active: boolean;
  onClick: () => void;
}> = ({ id, label, active, onClick }) => (
  <motion.button
    key={id}
    whileTap={{ scale: 0.97 }}
    transition={btnSpring}
    onClick={onClick}
    aria-pressed={active}
    className={cn(
      "px-4 py-1.5 rounded-full",
      "font-cormorant text-sm font-medium",
      "border transition-all duration-200 cursor-pointer whitespace-nowrap select-none",
      active
        ? "border-[#9CA3AF] bg-white text-[#111827] shadow-xs"
        : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#9CA3AF] hover:text-[#374151]"
    )}
  >
    {label}
  </motion.button>
);

// ─── Table header cell ────────────────────────────────────────────────────────

const TH: React.FC<{ children: React.ReactNode; align?: "left" | "center" | "right" }> = ({
  children,
  align = "left",
}) => (
  <th
    className={cn(
      "px-5 py-4 font-cormorant text-sm font-semibold text-[#6B7280] whitespace-nowrap",
      align === "center" && "text-center",
      align === "right"  && "text-right",
      align === "left"   && "text-left"
    )}
  >
    {children}
  </th>
);

// ─── Table row ────────────────────────────────────────────────────────────────

const TableRow: React.FC<{
  request: CreditRequest;
  index: number;
  isLast: boolean;
  showDisputeStatus: boolean;
  onView: (r: CreditRequest) => void;
}> = ({ request, index, isLast, showDisputeStatus, onView }) => (
  <motion.tr
    custom={index}
    variants={rowVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
    layout
    onClick={() => onView(request)}
    className={cn(
      "group cursor-pointer transition-colors duration-150 hover:bg-[#FAFAFA]",
      !isLast && "border-b border-[#F0F0F0]"
    )}
  >
    {/* Order ID */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#374151] tabular-nums">
        {request.orderNumber}
      </span>
    </td>

    {/* Date */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#374151] whitespace-nowrap">
        {request.date}
      </span>
    </td>

    {/* Venue Name */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#374151]">
        {request.clientName}
      </span>
    </td>

    {/* Item count */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#374151]">
        {request.itemsCount} items
      </span>
    </td>

    {/* Amount */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#374151] tabular-nums whitespace-nowrap">
        {request.amount}
      </span>
    </td>

    {/* Dispute Status (Dispute tab only) */}
    {showDisputeStatus && (
      <td className="px-5 py-4 text-center">
        {request.disputeStatus ? (
          <DisputeBadge status={request.disputeStatus} />
        ) : (
          <span className="font-cormorant text-sm text-[#9CA3AF]">—</span>
        )}
      </td>
    )}

    {/* View action (All Credit Requests tab only) */}
    {!showDisputeStatus && (
      <td className="px-5 py-4 text-center">
        <motion.button
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.93 }}
          transition={btnSpring}
          onClick={(e) => { e.stopPropagation(); onView(request); }}
          className="inline-flex items-center gap-1.5 font-cormorant text-sm text-[#374151] hover:text-[#013220] transition-colors cursor-pointer"
          aria-label={`View ${request.orderNumber}`}
        >
          <Eye className="w-4 h-4 shrink-0" />
          View
        </motion.button>
      </td>
    )}
  </motion.tr>
);

// ─── Empty State ──────────────────────────────────────────────────────────────

const EmptyState: React.FC = () => (
  <motion.tr
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.2 }}
  >
    <td colSpan={7}>
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center mb-3">
          <ShieldAlert className="w-6 h-6 text-[#9CA3AF]" />
        </div>
        <p className="font-cormorant text-xl font-medium text-[#374151]">
          No credit requests found
        </p>
        <p className="font-cormorant text-base text-[#9CA3AF] mt-1">
          There are no requests matching this filter.
        </p>
      </div>
    </td>
  </motion.tr>
);

// ─── Pagination ───────────────────────────────────────────────────────────────

const Pagination: React.FC<{
  currentPage: number;
  totalPages: number;
  onChange: (p: number) => void;
}> = ({ currentPage, totalPages, onChange }) => {
  const getPages = (): (number | "...")[] => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, "...", totalPages];
    if (currentPage >= totalPages - 3)
      return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  };

  return (
    <nav
      className="flex items-center justify-center gap-1.5 sm:gap-2"
      aria-label="Credit requests pagination"
    >
      {/* Prev */}
      <motion.button
        whileHover={{ scale: currentPage > 1 ? 1.08 : 1 }}
        whileTap={{ scale: currentPage > 1 ? 0.94 : 1 }}
        transition={btnSpring}
        onClick={() => currentPage > 1 && onChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className={cn(
          "w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center",
          "border transition-all duration-200",
          currentPage === 1
            ? "border-[#E5E7EB] bg-white text-[#9CA3AF] opacity-50 cursor-not-allowed"
            : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#013220] hover:bg-[#F0F7F4] cursor-pointer"
        )}
      >
        <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
      </motion.button>

      {/* Pages */}
      {getPages().map((p, idx) =>
        p === "..." ? (
          <span
            key={`ellipsis-${idx}`}
            className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center font-cormorant text-sm text-[#9CA3AF]"
          >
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
                : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#013220] hover:bg-[#F0F7F4]"
            )}
          >
            {p}
          </motion.button>
        )
      )}

      {/* Next */}
      <motion.button
        whileHover={{ scale: currentPage < totalPages ? 1.08 : 1 }}
        whileTap={{ scale: currentPage < totalPages ? 0.94 : 1 }}
        transition={btnSpring}
        onClick={() => currentPage < totalPages && onChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className={cn(
          "w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center",
          "border transition-all duration-200",
          currentPage === totalPages
            ? "border-[#E5E7EB] bg-white text-[#9CA3AF] opacity-50 cursor-not-allowed"
            : "border-[#E5E7EB] bg-white text-[#374151] hover:border-[#013220] hover:bg-[#F0F7F4] cursor-pointer"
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

  const [selectedRequest, setSelectedRequest] = useState<CreditRequest | null>(null);

  const isDisputeTab = activeTab === "dispute";

  return (
    <AnimatePresence mode="wait">
      {selectedRequest ? (
        /* ── Detail view (unchanged) ──────────────────────────────────── */
        <CreditRequestDetailView
          key="credit-detail"
          request={selectedRequest}
          onBack={() => setSelectedRequest(null)}
        />
      ) : (
        /* ── Table list view ──────────────────────────────────────────── */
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

          {/* Card: tabs + table */}
          <section className="bg-white rounded-3xl border border-[#F4F4F4] shadow-xs overflow-hidden">

            {/* ── Tab bar ── */}
            <div className="px-5 sm:px-6 pt-5 pb-0">
              <div className="inline-flex items-center gap-2">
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
            </div>

            {/* ── Table ── */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse">
                {/* Table head */}
                <thead>
                  <tr className="bg-[#F9FAFB] border-y border-[#F0F0F0]">
                    <TH>Order ID</TH>
                    <TH>Date</TH>
                    <TH>Venue Name</TH>
                    <TH>Item</TH>
                    <TH>Amount</TH>
                    {isDisputeTab
                      ? <TH align="center">Dispute Status</TH>
                      : <TH align="center">Action</TH>
                    }
                  </tr>
                </thead>

                {/* Table body */}
                <tbody>
                  <AnimatePresence mode="wait">
                    {requests.length > 0 ? (
                      requests.map((request, idx) => (
                        <TableRow
                          key={request.id}
                          request={request}
                          index={idx}
                          isLast={idx === requests.length - 1}
                          showDisputeStatus={isDisputeTab}
                          onView={setSelectedRequest}
                        />
                      ))
                    ) : (
                      <EmptyState key="empty" />
                    )}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* ── Pagination ── */}
            {totalPages > 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="px-5 sm:px-6 py-5 border-t border-[#F0F0F0]"
              >
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onChange={setPage}
                />
              </motion.div>
            )}
          </section>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SupplierCreditRequests;

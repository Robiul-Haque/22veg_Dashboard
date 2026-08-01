"use client";

import React, { useState } from "react";
import { Eye, Download, ChevronLeft, ChevronRight, FileText, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";
import { OrderHeader } from "./OrderHeader";
import useInvoice from "../../hooks/useInvoice";
import type { InvoiceRecord } from "../../data/mockInvoices";
import { generateInvoicePDF } from "../../lib/generateInvoicePDF";
import { MOCK_INVOICE } from "../../data/mockHelpSupport";
import Invoice from "../ui/Invoice";

// ─── Shared transition helper ─────────────────────────────────────────────────

const ease = [0.25, 0.1, 0.25, 1] as const; // cubic-bezier easeOut

// ─── Animation Variants ──────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease } as Transition,
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, delay: i * 0.06, ease } as Transition,
  }),
};

const tableRowVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.18, delay: i * 0.04, ease } as Transition,
  }),
  exit: { opacity: 0, y: -4, transition: { duration: 0.12 } as Transition },
};

// ─── Stat Card ───────────────────────────────────────────────────────────────

interface StatCardProps {
  title: string;
  value: string | number;
  index: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, index }) => (
  <motion.div
    custom={index}
    variants={cardVariants}
    initial="hidden"
    animate="visible"
    className="flex-1 min-w-0 px-6 py-5 sm:py-6"
  >
    <p className="font-cormorant text-sm sm:text-base text-[#64748B] leading-5 truncate">
      {title}
    </p>
    <h3 className="mt-1 font-cormorant text-2xl sm:text-3xl font-semibold text-[#0A0A0A] leading-tight tabular-nums">
      {value}
    </h3>
  </motion.div>
);

// ─── Tab Button ──────────────────────────────────────────────────────────────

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
    className={cn(
      "relative px-4 py-2 sm:px-5 rounded-lg font-cormorant text-sm sm:text-base font-medium transition-all duration-200 cursor-pointer whitespace-nowrap",
      active
        ? "bg-[#013220] text-white shadow-sm"
        : "bg-transparent text-[#374151] hover:text-[#013220] hover:bg-[#F0F7F4]"
    )}
    aria-pressed={active}
  >
    {label}
  </motion.button>
);

// ─── Invoice Table Row ────────────────────────────────────────────────────────

interface InvoiceRowProps {
  invoice: InvoiceRecord;
  index: number;
  isLast: boolean;
  onView: (inv: InvoiceRecord) => void;
  onDownload: (inv: InvoiceRecord) => void;
}

const InvoiceRow: React.FC<InvoiceRowProps> = ({
  invoice,
  index,
  isLast,
  onView,
  onDownload,
}) => (
  <motion.tr
    custom={index}
    variants={tableRowVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
    className={cn(
      "group transition-colors duration-150 hover:bg-[#F9FAFB]",
      !isLast && "border-b border-[#F0F0F0]"
    )}
  >
    {/* Invoice ID */}
    <td className="px-4 sm:px-6 py-4 sm:py-5">
      <span className="font-cormorant text-sm sm:text-base text-[#363B54] tabular-nums">
        {invoice.invoiceId}
      </span>
    </td>

    {/* Type */}
    <td className="px-4 sm:px-6 py-4 sm:py-5">
      <span className="font-cormorant text-sm sm:text-base text-[#363B54]">
        {invoice.type}
      </span>
    </td>

    {/* Date */}
    <td className="px-4 sm:px-6 py-4 sm:py-5">
      <span className="font-cormorant text-sm sm:text-base text-[#363B54] whitespace-nowrap">
        {invoice.date}
      </span>
    </td>

    {/* Amount */}
    <td className="px-4 sm:px-6 py-4 sm:py-5">
      <span className="font-cormorant text-sm sm:text-base text-[#363B54] tabular-nums whitespace-nowrap">
        {invoice.amount}
      </span>
    </td>

    {/* Actions */}
    <td className="px-4 sm:px-6 py-4 sm:py-5">
      <div className="flex items-center justify-center gap-4 sm:gap-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
          onClick={() => onView(invoice)}
          className="flex items-center gap-1.5 font-cormorant text-sm sm:text-base text-[#374151] hover:text-[#013220] transition-colors cursor-pointer"
          aria-label={`View invoice ${invoice.invoiceId}`}
        >
          <Eye className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" />
          <span>View</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
          onClick={() => onDownload(invoice)}
          className="flex items-center gap-1.5 font-cormorant text-sm sm:text-base text-[#374151] hover:text-[#013220] transition-colors cursor-pointer"
          aria-label={`Download PDF for invoice ${invoice.invoiceId}`}
        >
          <Download className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" />
          <span>PDF</span>
        </motion.button>
      </div>
    </td>
  </motion.tr>
);

// ─── Empty State ──────────────────────────────────────────────────────────────

const EmptyState: React.FC = () => (
  <motion.tr
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.2 }}
  >
    <td colSpan={5}>
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center mb-3">
          <FileText className="w-6 h-6 text-[#9CA3AF]" />
        </div>
        <p className="font-cormorant text-xl font-medium text-[#374151]">
          No invoices found
        </p>
        <p className="font-cormorant text-base text-[#9CA3AF] mt-1">
          There are no invoices matching this filter.
        </p>
      </div>
    </td>
  </motion.tr>
);

// ─── Main Component ───────────────────────────────────────────────────────────

export const SupplierInvoices: React.FC = () => {
  const { stats, tabs, activeTab, setActiveTab, invoices, page, setPage, totalPages } =
    useInvoice();
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(null);

  const handleDownloadPDF = (invRecord: InvoiceRecord) => {
    generateInvoicePDF({
      ...MOCK_INVOICE,
      invoiceNumber: invRecord.invoiceId,
      date: invRecord.date,
    });
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4 sm:space-y-5 font-cormorant text-left"
    >
      {/* Page Header */}
      <OrderHeader
        title="22 veg invoices"
        subtitle="Access all subscription invoices, commission charges in one place."
      />

      {/* Stats Row */}
      <section className="bg-white rounded-3xl border border-[#F4F4F4] shadow-xs overflow-hidden">
        <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-[#F0F0F0]">
          {stats.map((stat, i) => (
            <StatCard key={stat.title} title={stat.title} value={stat.value} index={i} />
          ))}
        </div>
      </section>

      {/* Filter Tabs + Table Card */}
      <section className="bg-white rounded-3xl border border-[#F4F4F4] shadow-xs overflow-hidden">
        {/* Tab Bar */}
        <div className="px-4 sm:px-6 py-4 border-b border-[#F0F0F0]">
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-0.5">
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

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px]">
            {/* Table Header */}
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#F0F0F0]">
                {["Invoice ID", "Type", "Date", "Amount"].map((col) => (
                  <th
                    key={col}
                    className="px-4 sm:px-6 py-3 sm:py-4 text-left font-cormorant text-sm sm:text-base font-semibold text-[#374151]"
                  >
                    {col}
                  </th>
                ))}
                <th className="px-4 sm:px-6 py-3 sm:py-4 text-center font-cormorant text-sm sm:text-base font-semibold text-[#374151]">
                  Action
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              <AnimatePresence mode="wait">
                {invoices.length > 0 ? (
                  invoices.map((invoice, idx) => (
                    <InvoiceRow
                      key={invoice.id}
                      invoice={invoice}
                      index={idx}
                      isLast={idx === invoices.length - 1}
                      onView={setSelectedInvoice}
                      onDownload={handleDownloadPDF}
                    />
                  ))
                ) : (
                  <EmptyState key="empty" />
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-4 sm:px-6 py-5 border-t border-[#F0F0F0]">
            <InvoicePagination
              currentPage={page}
              totalPages={totalPages}
              onChange={setPage}
            />
          </div>
        )}
      </section>

      {/* Invoice View Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 font-sans">
            <div className="flex justify-between items-center pb-4 mb-4 border-b border-gray-100">
              <h2 className="text-xl font-bold text-[#013220]">
                Invoice Preview — {selectedInvoice.invoiceId}
              </h2>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleDownloadPDF(selectedInvoice)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#013220] text-white rounded-lg text-sm font-medium hover:bg-[#01422b] transition-colors cursor-pointer"
                >
                  <Download size={16} />
                  Download PDF
                </button>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto flex justify-center bg-gray-50 p-4 rounded-xl">
              <Invoice
                invoice={{
                  ...MOCK_INVOICE,
                  invoiceNumber: selectedInvoice.invoiceId,
                  date: selectedInvoice.date,
                }}
              />
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

// ─── Pagination ───────────────────────────────────────────────────────────────

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const InvoicePagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onChange }) => {
  const getPages = (): (number | "...")[] => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }
    if (currentPage >= totalPages - 3) {
      return [1, "...", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
  };

  const btnSpring: Transition = { type: "spring", stiffness: 500, damping: 20 };

  return (
    <nav className="flex items-center justify-center gap-1.5 sm:gap-2" aria-label="Invoice pagination">
      {/* Prev */}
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

      {/* Page Numbers */}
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
              "w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-cormorant text-sm font-medium border transition-all duration-200 cursor-pointer select-none",
              p === currentPage
                ? "bg-[#013220] border-[#013220] text-white shadow-sm"
                : "border-[#E5E7EB] bg-white text-[#363B54] hover:border-[#013220] hover:bg-[#F0F7F4]"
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

export default SupplierInvoices;

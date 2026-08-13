"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";
import { OrderHeader } from "./OrderHeader";
import useInvoice from "../../hooks/useInvoice";
import type { InvoiceRecord } from "../../data/mockInvoices";
import { generateInvoicePDF } from "../../lib/generateInvoicePDF";
import { MOCK_INVOICE } from "../../data/mockHelpSupport";
import { InvoicePreviewModal } from "../ui/InvoicePreviewModal";
import Tabs from "../ui/Tabs";
import { Pagination } from "../ui/Pagination";
import MonthRangeFilter from "../ui/MonthRangeFilter";
import StatsCards from "../ui/StatsCards";

import PdfActions from "../venueDashboard/orders/PdfActions";
import { FileText } from "lucide-react";

// Shared transition helper

const ease = [0.25, 0.1, 0.25, 1] as const;

const containerVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease } as Transition,
  },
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

// Invoice Table Row

interface InvoiceRowProps {
  invoice: InvoiceRecord;
  index: number;
  isLast: boolean;
  onView: (inv: InvoiceRecord) => void;
  onDownload: (inv: InvoiceRecord) => void;
}

const InvoiceRow: React.FC<InvoiceRowProps> = ({ invoice, index, isLast, onView, onDownload }) => (
  <motion.tr
    custom={index}
    variants={tableRowVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
    className={cn("group transition-colors duration-150 hover:bg-[#F9FAFB]", !isLast && "border-b border-[#F0F0F0]")}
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
    <td className="px-4 sm:px-6 py-4 sm:py-5" onClick={(e) => e.stopPropagation()}>
      <PdfActions
        onView={() => onView(invoice)}
        onDownload={() => onDownload(invoice)}
      />
    </td>
  </motion.tr>
);

// Empty State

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

// Main Component

export const SupplierInvoices: React.FC = () => {
  const { stats, tabs, activeTab, setActiveTab, invoices, page, setPage, totalPages } = useInvoice({ role: "supplier" });
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(null);

  // Month range state matching Figma ("20 May 26", "20 June 26")
  const [fromMonth, setFromMonth] = useState("20 May 26");
  const [toMonth, setToMonth] = useState("20 June 26");

  const handleSearch = () => {
    setPage(1);
  };

  const handleDownloadPDF = (invRecord: InvoiceRecord) => {
    generateInvoicePDF({
      ...MOCK_INVOICE,
      invoiceNumber: invRecord.invoiceId,
      date: invRecord.date,
    }, { isSupplier: true });
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4 sm:space-y-6 font-cormorant text-left"
    >
      {/* Page Header */}
      <OrderHeader
        title="22 veg invoices"
        subtitle="Access all subscription invoices, commission charges in one place."
      />

      {/* Date Range Filter */}
      <MonthRangeFilter
        fromMonth={fromMonth}
        toMonth={toMonth}
        onFromMonthChange={setFromMonth}
        onToMonthChange={setToMonth}
        onSearch={handleSearch}
      />

      {/* 3 Stat Cards */}
      <StatsCards items={stats} />

      {/* Filter Tabs + Table Card */}
      <section className="space-y-4">
        <div className="w-full overflow-x-auto scrollbar-none py-0.5">
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onChange={setActiveTab}
            className="w-full sm:w-auto"
          />
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-3xl border border-[#F4F4F4] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-130">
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
        </div>

        {/* Pagination */}
        {totalPages > 0 && (
          <div className="pt-2">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onChange={setPage}
            />
          </div>
        )}
      </section>

      {/* Invoice View Modal */}
      {selectedInvoice && (
        <InvoicePreviewModal
          title={`Invoice Preview — ${selectedInvoice.invoiceId}`}
          invoice={{
            ...MOCK_INVOICE,
            invoiceNumber: selectedInvoice.invoiceId,
            date: selectedInvoice.date,
          }}
          isSupplier={true}
          onDownload={() => handleDownloadPDF(selectedInvoice)}
          onClose={() => setSelectedInvoice(null)}
        />
      )}
    </motion.div>
  );
};

export default SupplierInvoices;
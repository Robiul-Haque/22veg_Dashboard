import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";
import { OrderHeader } from "./OrderHeader";
import useInvoice from "../../hooks/useInvoice";
import type { InvoiceRecord } from "../../types/invoice";
import { generateInvoicePDF, printInvoicePDF } from "../../lib/generateInvoicePDF";
import { toSupplier22VegInvoiceMock } from "../../lib/orderPdf";
import { InvoicePreviewModal } from "../ui/InvoicePreviewModal";
import Tabs from "../ui/Tabs";
import { Pagination } from "../ui/Pagination";
import MonthRangeFilter from "../ui/MonthRangeFilter";
import StatsCards from "../ui/StatsCards";

import PdfActions from "../venueDashboard/orders/PdfActions";
import { FileText, Loader2 } from "lucide-react";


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
    <td className="px-4 sm:px-6 pr-6 sm:pr-8 py-4 sm:py-5 text-right" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center justify-end">
        <PdfActions
          onView={() => onView(invoice)}
          onDownload={() => onDownload(invoice)}
        />
      </div>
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
  const [fromMonth, setFromMonth] = useState("20 May 26");
  const [toMonth, setToMonth] = useState("20 June 26");
  const [appliedFilters, setAppliedFilters] = useState<{
    fromMonth?: string;
    toMonth?: string;
  }>({});

  const { stats, tabs, activeTab, setActiveTab, invoices, page, setPage, totalPages, isLoading } = useInvoice({
    role: "supplier",
    fromMonth: appliedFilters.fromMonth,
    toMonth: appliedFilters.toMonth,
  });

  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(null);

  const handleSearch = () => {
    setPage(1);
    setAppliedFilters({
      fromMonth,
      toMonth,
    });
  };

  const handleClearFilter = () => {
    setPage(1);
    setFromMonth("20 May 26");
    setToMonth("20 June 26");
    setAppliedFilters({});
  };

  const handleDownloadPDF = (invRecord: InvoiceRecord) => {
    const isCredit = invRecord.type === "Credit Notes" || invRecord.type === "Credit Account";
    generateInvoicePDF(toSupplier22VegInvoiceMock(invRecord), {
      isSupplier: true,
      documentTitle: isCredit ? "CREDIT NOTE" : `${invRecord.type}_Invoice`,
    });
  };

  const handlePrintPDF = (invRecord: InvoiceRecord) => {
    const isCredit = invRecord.type === "Credit Notes" || invRecord.type === "Credit Account";
    printInvoicePDF(toSupplier22VegInvoiceMock(invRecord), {
      isSupplier: true,
      documentTitle: isCredit ? "CREDIT NOTE" : `${invRecord.type}_Invoice`,
    });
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
        title="22 Veg Invoices"
        subtitle="Access all subscription invoices, commission charges in one place."
      />

      {/* Date Range Filter */}
      <div className="space-y-2">
        <MonthRangeFilter
          fromMonth={fromMonth}
          toMonth={toMonth}
          onFromMonthChange={setFromMonth}
          onToMonthChange={setToMonth}
          onSearch={handleSearch}
        />
        {(appliedFilters.fromMonth || appliedFilters.toMonth) && (
          <div className="flex items-center justify-between px-2 text-sm text-[#64748B] font-cormorant">
            <span>
              Filtering from <strong>{appliedFilters.fromMonth}</strong> to{" "}
              <strong>{appliedFilters.toMonth}</strong>
            </span>
            <button
              onClick={handleClearFilter}
              className="text-forest-green hover:underline cursor-pointer font-medium"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      {/* 3 Stat Cards */}
      <StatsCards items={stats} />

      {/* Filter Tabs + Table Card Container */}
      <section className="bg-white rounded-3xl p-4 sm:p-6 flex flex-col gap-6 border border-[#F4F4F4] shadow-xs">
        <div className="w-full overflow-x-auto scrollbar-none py-0.5">
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onChange={setActiveTab}
            className="w-full sm:w-auto"
          />
        </div>

        {/* Table Container */}
        <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs">
          <div className="overflow-x-auto scrollbar-none">
            <table className="table-fixed w-full min-w-[820px] border-separate border-spacing-0 font-cormorant text-left">
              <colgroup>
                <col className="w-[22%]" />
                <col className="w-[18%]" />
                <col className="w-[20%]" />
                <col className="w-[18%]" />
                <col className="w-[22%]" />
              </colgroup>
              {/* Table Header */}
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                  {["Invoice ID", "Type", "Date", "Amount"].map((col) => (
                    <th
                      key={col}
                      className="px-4 sm:px-6 py-3.5 text-left font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap"
                    >
                      {col}
                    </th>
                  ))}
                  <th className="px-4 sm:px-6 pr-6 sm:pr-8 py-3.5 text-right font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">
                    Action
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody>
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <tr>
                      <td colSpan={5} className="py-16 text-center">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <Loader2 className="w-8 h-8 text-forest-green animate-spin" />
                          <p className="font-cormorant text-sm text-[#64748B]">Loading invoices from server...</p>
                        </div>
                      </td>
                    </tr>
                  ) : invoices.length > 0 ? (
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
        {totalPages > 1 && (
          <div className="pt-4">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onChange={setPage}
            />
          </div>
        )}
      </section>

      {/* Invoice / Credit Note View Modal */}
      {selectedInvoice && (
        <InvoicePreviewModal
          title={`${selectedInvoice.type === "Credit Notes" || selectedInvoice.type === "Credit Account" ? "Credit Note" : `${selectedInvoice.type} Invoice`} Preview — ${selectedInvoice.invoiceId}`}
          invoice={toSupplier22VegInvoiceMock(selectedInvoice)}
          isSupplier={true}
          onDownload={() => handleDownloadPDF(selectedInvoice)}
          onPrint={() => handlePrintPDF(selectedInvoice)}
          onClose={() => setSelectedInvoice(null)}
        />
      )}
    </motion.div>
  );
};

export default SupplierInvoices;
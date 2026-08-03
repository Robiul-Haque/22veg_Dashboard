"use client";

import React, { useState } from "react";
import { Eye, Download, Printer, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";
import { MOCK_ORDER_INVOICES } from "../../data/mockSupplierOrderInvoices";
import type {
  OrderInvoiceRecord,
  OrderInvoiceStatus,
} from "../../data/mockSupplierOrderInvoices";
import { toInvoiceMock } from "../../lib/orderInvoice";
import {
  generateInvoicePDF,
  printInvoicePDF,
} from "../../lib/generateInvoicePDF";
import { InvoicePreviewModal } from "../ui/InvoicePreviewModal";
import { Pagination } from "../ui/Pagination";

// ─── Shared transition helper ─────────────────────────────────────────────────

const ease = [0.25, 0.1, 0.25, 1] as const; // cubic-bezier easeOut

// ─── Animation Variants ──────────────────────────────────────────────────────

const tableRowVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.18, delay: i * 0.04, ease } as Transition,
  }),
  exit: { opacity: 0, y: -4, transition: { duration: 0.12 } as Transition },
};

// ─── Status badge config ─────────────────────────────────────────────────────

const STATUS_BADGE: Record<
  OrderInvoiceStatus,
  { bg: string; text: string; border: string }
> = {
  Paid: {
    bg: "bg-[#F0FDF4]",
    text: "text-[#16A34A]",
    border: "border-[#86EFAC]",
  },
  OnAccount: {
    bg: "bg-[#FFFBEB]",
    text: "text-[#D97706]",
    border: "border-[#FCD34D]",
  },
};

const StatusBadge: React.FC<{ status: OrderInvoiceStatus }> = ({ status }) => {
  const { bg, text, border } = STATUS_BADGE[status];
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap",
        "rounded-full border px-3.5 py-1",
        "font-cormorant text-sm font-medium select-none",
        bg,
        text,
        border,
      )}
    >
      {status == "OnAccount" ? "On Account" : "Paid"}
    </span>
  );
};

// ─── Table header cell ────────────────────────────────────────────────────────

const TH: React.FC<{
  children: React.ReactNode;
  align?: "left" | "center";
}> = ({ children, align = "left" }) => (
  <th
    className={cn(
      "px-5 py-4 font-cormorant text-sm font-semibold text-[#6B7280] whitespace-nowrap",
      align === "center" ? "text-center" : "text-left",
    )}
  >
    {children}
  </th>
);

// ─── Invoice Table Row ────────────────────────────────────────────────────────

interface InvoiceRowProps {
  invoice: OrderInvoiceRecord;
  index: number;
  isLast: boolean;
  onView: (inv: OrderInvoiceRecord) => void;
  onDownload: (inv: OrderInvoiceRecord) => void;
  onPrint: (inv: OrderInvoiceRecord) => void;
}

const InvoiceRow: React.FC<InvoiceRowProps> = ({
  invoice,
  index,
  isLast,
  onView,
  onDownload,
  onPrint,
}) => (
  <motion.tr
    custom={index}
    variants={tableRowVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
    onClick={() => onView(invoice)}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onView(invoice);
      }
    }}
    role="button"
    tabIndex={0}
    aria-label={`Open invoice ${invoice.invoiceNumber}`}
    className={cn(
      "group transition-colors duration-150 hover:bg-[#F9FAFB] cursor-pointer outline-none focus-visible:bg-[#F9FAFB]",
      !isLast && "border-b border-[#F0F0F0]",
    )}
  >
    {/* Invoice Number */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#363B54] tabular-nums whitespace-nowrap">
        {invoice.invoiceNumber}
      </span>
    </td>

    {/* Order Number */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#363B54] tabular-nums whitespace-nowrap">
        {invoice.orderNumber}
      </span>
    </td>

    {/* Venue */}
    <td className="px-5 py-4">
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="font-cormorant text-sm text-[#363B54] truncate">
          {invoice.venue.name}
        </span>
        <span className="font-cormorant text-xs text-[#9CA3AF] truncate max-w-55">
          {invoice.venue.address}
        </span>
      </div>
    </td>

    {/* Delivery Date */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#363B54] whitespace-nowrap">
        {invoice.deliveryDate}
      </span>
    </td>

    {/* Invoice Date */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#363B54] whitespace-nowrap">
        {invoice.invoiceDate}
      </span>
    </td>

    {/* Amount */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#363B54] tabular-nums whitespace-nowrap">
        £{invoice.amount.toFixed(2)}
      </span>
    </td>

    {/* Status */}
    <td className="px-5 py-4 text-center">
      <StatusBadge status={invoice.status} />
    </td>

    {/* Actions */}
    <td className="px-5 py-4">
      <div className="flex items-center justify-center gap-4 sm:gap-5">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
          onClick={(e) => {
            e.stopPropagation();
            onView(invoice);
          }}
          className="flex items-center gap-1.5 font-cormorant text-sm text-[#374151] hover:text-[#013220] transition-colors cursor-pointer"
          aria-label={`View invoice ${invoice.invoiceNumber}`}
        >
          <Eye className="w-4 h-4 shrink-0" />
          <span>View</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
          onClick={(e) => {
            e.stopPropagation();
            onDownload(invoice);
          }}
          className="flex items-center gap-1.5 font-cormorant text-sm text-[#374151] hover:text-[#013220] transition-colors cursor-pointer"
          aria-label={`Download PDF for invoice ${invoice.invoiceNumber}`}
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>PDF</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
          onClick={(e) => {
            e.stopPropagation();
            onPrint(invoice);
          }}
          className="flex items-center gap-1.5 font-cormorant text-sm text-[#374151] hover:text-[#013220] transition-colors cursor-pointer"
          aria-label={`Print invoice ${invoice.invoiceNumber}`}
        >
          <Printer className="w-4 h-4 shrink-0" />
          <span>Print</span>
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
    <td colSpan={8}>
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center mb-3">
          <FileText className="w-6 h-6 text-[#9CA3AF]" />
        </div>
        <p className="font-cormorant text-xl font-medium text-[#374151]">
          No order invoices found
        </p>
        <p className="font-cormorant text-base text-[#9CA3AF] mt-1">
          Invoices generated for your venues will appear here.
        </p>
      </div>
    </td>
  </motion.tr>
);

// ─── Main Component ───────────────────────────────────────────────────────────

export const SupplierOrderInvoices: React.FC = () => {
  const [page, setPage] = useState(1);
  const [selectedInvoice, setSelectedInvoice] =
    useState<OrderInvoiceRecord | null>(null);

  const PER_PAGE = 6;
  const totalPages = Math.max(
    1,
    Math.ceil(MOCK_ORDER_INVOICES.length / PER_PAGE),
  );
  const invoices = MOCK_ORDER_INVOICES.slice(
    (page - 1) * PER_PAGE,
    page * PER_PAGE,
  );

  const handleDownloadPDF = (record: OrderInvoiceRecord) => {
    generateInvoicePDF(toInvoiceMock(record));
  };

  const handlePrint = (record: OrderInvoiceRecord) => {
    printInvoicePDF(toInvoiceMock(record));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="font-cormorant text-left"
    >
      {/* ── Invoice table ── */}
      <div className="overflow-hidden rounded-3xl border border-[#F4F4F4] bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse">
            {/* Table head */}
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#F0F0F0]">
                <TH>Invoice Number</TH>
                <TH>Order Number</TH>
                <TH>Venue</TH>
                <TH>Delivery Date</TH>
                <TH>Invoice Date</TH>
                <TH>Amount</TH>
                <TH align="center">Status</TH>
                <TH align="center">Action</TH>
              </tr>
            </thead>

            {/* Table body */}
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
                      onPrint={handlePrint}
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
          <div className="px-5 py-5 border-t border-[#F0F0F0]">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onChange={setPage}
            />
          </div>
        )}
      </div>

      {/* ── Invoice Preview Modal ── */}
      {selectedInvoice && (
        <InvoicePreviewModal
          title={`Invoice Preview — ${selectedInvoice.invoiceNumber}`}
          invoice={toInvoiceMock(selectedInvoice)}
          onDownload={() => handleDownloadPDF(selectedInvoice)}
          onPrint={() => handlePrint(selectedInvoice)}
          onClose={() => setSelectedInvoice(null)}
        />
      )}
    </motion.div>
  );
};

export default SupplierOrderInvoices;

import React, { useState, useMemo } from "react";
import { Eye, Download, Printer, FileText, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";
import type { SupplierCreditNoteRecord, SupplierCreditNoteStatus } from "../../types/creditRequest";
import { toCreditNoteInvoiceMock } from "../../lib/orderInvoice";
import { generateInvoicePDF, printInvoicePDF } from "../../lib/generateInvoicePDF";
import { InvoicePreviewModal } from "../ui/InvoicePreviewModal";
import { Pagination } from "../ui/Pagination";
import { pdfActionClass } from "../venueDashboard/orders/PdfActions";
import { useGetSupplierCreditNotesQuery } from "../../redux/features/credit/creditApi";

const ease = [0.25, 0.1, 0.25, 1] as const;

const tableRowVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.18, delay: i * 0.04, ease } as Transition,
  }),
  exit: { opacity: 0, y: -4, transition: { duration: 0.12 } as Transition },
};

const STATUS_BADGE: Record<SupplierCreditNoteStatus, { bg: string; text: string; border: string }> = {
  Approved: {
    bg: "bg-[#E8F5EE]",
    text: "text-[#013220]",
    border: "border-[#013220]/20",
  },
  Applied: {
    bg: "bg-[#EAF2FD]",
    text: "text-[#2F78EE]",
    border: "border-[#ACC9F8]",
  },
  Pending: {
    bg: "bg-[#FFFBEB]",
    text: "text-[#D97706]",
    border: "border-[#FCD34D]",
  },
};

const StatusBadge: React.FC<{ status: SupplierCreditNoteStatus }> = ({ status }) => {
  const { bg, text, border } = STATUS_BADGE[status] || STATUS_BADGE.Approved;
  return (
    <span className={cn("inline-flex items-center justify-center whitespace-nowrap", "rounded-full border px-3.5 py-1", "font-cormorant text-sm font-medium select-none", bg, text, border,)}>
      {status}
    </span>
  );
};

const TH: React.FC<{ children: React.ReactNode; align?: "left" | "center" | "right"; className?: string }> = ({ children, align = "left", className }) => (
  <th className={cn("px-4 sm:px-6 py-3.5 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap", align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left", className)}>
    {children}
  </th>
);

interface CreditNoteRowProps {
  creditNote: SupplierCreditNoteRecord;
  index: number;
  isLast: boolean;
  onView: (cnRec: SupplierCreditNoteRecord) => void;
  onDownload: (cnRec: SupplierCreditNoteRecord) => void;
  onPrint: (cnRec: SupplierCreditNoteRecord) => void;
}

const CreditNoteRow: React.FC<CreditNoteRowProps> = ({ creditNote, index, isLast, onView, onDownload, onPrint }) => (
  <motion.tr
    custom={index}
    variants={tableRowVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
    onClick={() => onView(creditNote)}
    className={cn("group transition-colors duration-150 hover:bg-[#F9FAFB] cursor-pointer", !isLast && "border-b border-[#F0F0F0]")}
  >
    {/* Credit Note Number */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-base font-semibold text-[#111827] group-hover:text-[#013220] transition-colors">
        {creditNote.creditNoteNumber}
      </span>
    </td>

    {/* Order Number */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm font-medium text-[#6B7280]">
        {creditNote.orderNumber}
      </span>
    </td>

    {/* Venue / Client */}
    <td className="px-5 py-4">
      <div className="flex flex-col">
        <span className="font-cormorant text-base font-medium text-[#111827]">
          {creditNote.venue.name}
        </span>
        <span className="font-cormorant text-xs text-[#9CA3AF]">
          {creditNote.venue.address}
        </span>
      </div>
    </td>

    {/* Issue Date */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#374151] whitespace-nowrap">
        {creditNote.issueDate}
      </span>
    </td>

    {/* Reason */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-sm text-[#374151]">
        {creditNote.reason}
      </span>
    </td>

    {/* Amount */}
    <td className="px-5 py-4">
      <span className="font-cormorant text-base font-bold text-[#111827] tabular-nums whitespace-nowrap">
        -£{creditNote.amount.toFixed(2)}
      </span>
    </td>

    {/* Status */}
    <td className="px-5 py-4 text-center">
      <StatusBadge status={creditNote.status} />
    </td>

    {/* Actions */}
    <td className="px-5 pr-6 sm:pr-8 py-4 text-right" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => onView(creditNote)}
          title="View Credit Note"
          aria-label={`View credit note ${creditNote.creditNoteNumber}`}
          className={pdfActionClass}
        >
          <Eye className="h-4 w-4 shrink-0 transition-colors" />
        </button>

        <button
          type="button"
          onClick={() => onDownload(creditNote)}
          title="Download PDF"
          aria-label={`Download PDF for credit note ${creditNote.creditNoteNumber}`}
          className={pdfActionClass}
        >
          <Download className="h-4 w-4 shrink-0 transition-colors" />
        </button>

        <button
          type="button"
          onClick={() => onPrint(creditNote)}
          title="Print"
          aria-label={`Print credit note ${creditNote.creditNoteNumber}`}
          className={pdfActionClass}
        >
          <Printer className="h-4 w-4 shrink-0 transition-colors" />
        </button>
      </div>
    </td>
  </motion.tr>
);

const PAGE_SIZE = 5;

export const SupplierOrderCreditNotes: React.FC = () => {
  const [page, setPage] = useState(1);
  const [selectedCreditNote, setSelectedCreditNote] = useState<SupplierCreditNoteRecord | null>(null);

  const { data: response, isLoading } = useGetSupplierCreditNotesQuery({ limit: 100 });
  const backendNotes = useMemo(() => response?.data || [], [response?.data]);

  const liveCreditNotes: SupplierCreditNoteRecord[] = useMemo(() => {
    if (!backendNotes.length) return [];
    return backendNotes.map((cn) => ({
      id: cn.id,
      creditNoteNumber: cn.creditNoteNumber,
      orderNumber: cn.orderNumber,
      venue: {
        name: cn.venueName || "Venue",
        address: cn.venueAddress || "London, UK",
      },
      issueDate: new Date(cn.issueDate || cn.createdAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      reason: cn.reason || "General Adjustment",
      amount: Number(cn.amount) || 0,
      status: (cn.status === "APPROVED" ? "Approved" : cn.status === "APPLIED" ? "Applied" : "Pending") as SupplierCreditNoteStatus,
    }));
  }, [backendNotes]);

  const creditNotes = liveCreditNotes;

  const totalPages = Math.max(1, Math.ceil(creditNotes.length / PAGE_SIZE));
  const displayedNotes = creditNotes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleDownloadPDF = (cnRec: SupplierCreditNoteRecord) => {
    const mock = toCreditNoteInvoiceMock({
      id: cnRec.id,
      orderNumber: cnRec.orderNumber,
      date: cnRec.issueDate,
      itemsCount: 1,
      clientName: cnRec.venue.name,
      amount: `£${cnRec.amount.toFixed(2)}`,
      status: "Credit Note created",
      disputeStatus: "Solved",
    });

    generateInvoicePDF(mock, { isSupplier: true, documentTitle: "CREDIT NOTE" });
  };

  const handlePrintPDF = (cnRec: SupplierCreditNoteRecord) => {
    const mock = toCreditNoteInvoiceMock({
      id: cnRec.id,
      orderNumber: cnRec.orderNumber,
      date: cnRec.issueDate,
      itemsCount: 1,
      clientName: cnRec.venue.name,
      amount: `£${cnRec.amount.toFixed(2)}`,
      status: "Credit Note created",
      disputeStatus: "Solved",
    });

    printInvoicePDF(mock, { isSupplier: true, documentTitle: "CREDIT NOTE" });
  };

  return (
    <div className="space-y-4 font-cormorant text-left">
      {/* Table Container */}
      <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs">
          <div className="overflow-x-auto scrollbar-none">
            <table className="table-fixed w-full min-w-240 border-separate border-spacing-0 font-cormorant text-left">
              <colgroup>
                <col className="w-[13%]" />
                <col className="w-[13%]" />
                <col className="w-[15%]" />
                <col className="w-[11%]" />
                <col className="w-[12%]" />
                <col className="w-[9%]" />
                <col className="w-[12%]" />
                <col className="w-[15%]" />
              </colgroup>
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                  <TH>Credit Note</TH>
                  <TH>Order Number</TH>
                  <TH>Venue / Client</TH>
                  <TH>Issue Date</TH>
                  <TH>Reason</TH>
                  <TH>Amount</TH>
                  <TH align="center">Status</TH>
                  <TH align="right" className="pr-6 sm:pr-8">Action</TH>
                </tr>
              </thead>

              <tbody>
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <tr>
                      <td colSpan={8} className="py-16 text-center">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <Loader2 className="w-8 h-8 text-forest-green animate-spin" />
                          <p className="font-cormorant text-sm text-[#64748B]">Loading credit notes from server...</p>
                        </div>
                      </td>
                    </tr>
                  ) : displayedNotes.length > 0 ? (
                    displayedNotes.map((cnRec, idx) => (
                      <CreditNoteRow
                        key={cnRec.id}
                        creditNote={cnRec}
                        index={idx}
                        isLast={idx === displayedNotes.length - 1}
                        onView={setSelectedCreditNote}
                        onDownload={handleDownloadPDF}
                        onPrint={handlePrintPDF}
                      />
                    ))
                  ) : (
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
                            No credit notes found
                          </p>
                        </div>
                      </td>
                    </motion.tr>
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

      {/* Credit Note Preview Modal */}
      {selectedCreditNote && (
        <InvoicePreviewModal
          title={`Credit Note Preview — ${selectedCreditNote.creditNoteNumber}`}
          invoice={toCreditNoteInvoiceMock({
            id: selectedCreditNote.id,
            orderNumber: selectedCreditNote.orderNumber,
            date: selectedCreditNote.issueDate,
            itemsCount: 1,
            clientName: selectedCreditNote.venue.name,
            amount: `£${selectedCreditNote.amount.toFixed(2)}`,
            status: "Credit Note created",
            disputeStatus: "Solved",
          })}
          isSupplier={true}
          onDownload={() => handleDownloadPDF(selectedCreditNote)}
          onPrint={() => handlePrintPDF(selectedCreditNote)}
          onClose={() => setSelectedCreditNote(null)}
        />
      )}
    </div>
  );
};

export default SupplierOrderCreditNotes;
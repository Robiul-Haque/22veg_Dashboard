import React, { useState, useMemo } from "react";
import { Eye, Download, Printer, FileText, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";
import type { OrderInvoiceRecord, OrderInvoiceStatus } from "../../types/invoice";
import { toInvoiceMock } from "../../lib/orderInvoice";
import { generateInvoicePDF, printInvoicePDF } from "../../lib/generateInvoicePDF";
import { InvoicePreviewModal } from "../ui/InvoicePreviewModal";
import { Pagination } from "../ui/Pagination";
import { pdfActionClass } from "../venueDashboard/orders/PdfActions";
import { useGetOrderInvoicesQuery } from "../../redux/features/invoice/invoiceApi";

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

const STATUS_BADGE: Record<OrderInvoiceStatus, { bg: string; text: string; border: string }> = {
  Paid: {
    bg: "bg-[#E8F5EE]",
    text: "text-[#013220]",
    border: "border-[#013220]/20",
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
    <span className={cn("inline-flex items-center justify-center whitespace-nowrap", "rounded-full border px-3.5 py-1", "font-cormorant text-sm font-medium select-none", bg, text, border,)}>
      {status == "OnAccount" ? "On Account" : "Paid"}
    </span>
  );
};

const TH: React.FC<{ children: React.ReactNode; align?: "left" | "center" | "right"; className?: string }> = ({ children, align = "left", className }) => (
  <th className={cn("px-4 sm:px-6 py-3.5 font-cormorant text-xs sm:text-sm font-bold text-[#363B54]", align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left", className)}>
    {children}
  </th>
);

// Invoice Table Row

interface InvoiceRowProps {
  invoice: OrderInvoiceRecord;
  index: number;
  isLast: boolean;
  onView: (inv: OrderInvoiceRecord) => void;
  onDownload: (inv: OrderInvoiceRecord) => void;
  onPrint: (inv: OrderInvoiceRecord) => void;
}

const InvoiceRow: React.FC<InvoiceRowProps> = ({ invoice, index, isLast, onView, onDownload, onPrint }) => (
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
    className={cn("group transition-colors duration-150 hover:bg-[#F9FAFB] cursor-pointer outline-none focus-visible:bg-[#F9FAFB]", !isLast && "border-b border-[#F0F0F0]")}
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
    <td className="px-5 pr-6 sm:pr-8 py-4 text-right" onClick={(e) => e.stopPropagation()}>
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => onView(invoice)}
          title="View"
          aria-label={`View invoice ${invoice.invoiceNumber}`}
          className={pdfActionClass}
        >
          <Eye className="h-4 w-4 shrink-0 transition-colors" />
        </button>

        <button
          type="button"
          onClick={() => onDownload(invoice)}
          title="Download PDF"
          aria-label={`Download PDF for invoice ${invoice.invoiceNumber}`}
          className={pdfActionClass}
        >
          <Download className="h-4 w-4 shrink-0 transition-colors" />
        </button>

        <button
          type="button"
          onClick={() => onPrint(invoice)}
          title="Print"
          aria-label={`Print invoice ${invoice.invoiceNumber}`}
          className={pdfActionClass}
        >
          <Printer className="h-4 w-4 shrink-0 transition-colors" />
        </button>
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

// Main Component
export const SupplierOrderInvoices: React.FC = () => {
  const [page, setPage] = useState(1);
  const [selectedInvoice, setSelectedInvoice] =
    useState<OrderInvoiceRecord | null>(null);

  const { data: response, isLoading } = useGetOrderInvoicesQuery({ limit: 100 });
  const backendOrderInvoices = useMemo(() => response?.data || [], [response?.data]);

  const liveOrderInvoices: OrderInvoiceRecord[] = useMemo(() => {
    if (!backendOrderInvoices.length) return [];
    return backendOrderInvoices.map((inv) => ({
      id: inv.id,
      invoiceNumber: inv.invoiceNumber,
      orderNumber: inv.order?.orderNumber || "#ORD-UNKNOWN",
      venue: {
        name: inv.order?.venue?.company?.companyName || inv.order?.venue?.fullName || "Venue",
        address: inv.order?.venue?.company?.tradingAddress || "London, UK",
      },
      deliveryDate: inv.deliveryDate
        ? new Date(inv.deliveryDate).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : "Pending",
      invoiceDate: new Date(inv.invoiceDate || inv.createdAt).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      amount: Number(inv.amount) || 0,
      status: (inv.status === "PAID" ? "Paid" : "OnAccount") as OrderInvoiceStatus,
    }));
  }, [backendOrderInvoices]);

  const allInvoices = liveOrderInvoices;

  const PER_PAGE = 6;
  const totalPages = Math.max(
    1,
    Math.ceil(allInvoices.length / PER_PAGE),
  );
  const invoices = allInvoices.slice(
    (page - 1) * PER_PAGE,
    page * PER_PAGE,
  );

  const handleDownloadPDF = (record: OrderInvoiceRecord) => {
    generateInvoicePDF(toInvoiceMock(record), { isSupplier: true });
  };

  const handlePrint = (record: OrderInvoiceRecord) => {
    printInvoicePDF(toInvoiceMock(record), { isSupplier: true });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="space-y-4 font-cormorant text-left"
    >
      <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs">
          <div className="overflow-x-auto scrollbar-none">
            <table className="table-fixed w-full min-w-240 border-separate border-spacing-0 font-cormorant text-left">
              <colgroup>
                <col className="w-[13%]" />
                <col className="w-[13%]" />
                <col className="w-[15%]" />
                <col className="w-[11%]" />
                <col className="w-[11%]" />
                <col className="w-[10%]" />
                <col className="w-[12%]" />
                <col className="w-[15%]" />
              </colgroup>
              {/* Table head */}
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                  <TH>Invoice Number</TH>
                  <TH>Order Number</TH>
                  <TH>Venue</TH>
                  <TH>Delivery Date</TH>
                  <TH>Invoice Date</TH>
                  <TH>Amount</TH>
                  <TH align="center">Status</TH>
                  <TH align="right" className="pr-6 sm:pr-8">Action</TH>
                </tr>
              </thead>

              {/* Table body */}
              <tbody>
                <AnimatePresence mode="wait">
                  {isLoading ? (
                    <tr>
                      <td colSpan={8} className="py-16 text-center">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <Loader2 className="w-8 h-8 text-forest-green animate-spin" />
                          <p className="font-cormorant text-sm text-[#64748B]">Loading order invoices from server...</p>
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

      {/* ── Invoice Preview Modal ── */}
      {selectedInvoice && (
        <InvoicePreviewModal
          title={`Invoice Preview — ${selectedInvoice.invoiceNumber}`}
          invoice={toInvoiceMock(selectedInvoice)}
          isSupplier={true}
          onDownload={() => handleDownloadPDF(selectedInvoice)}
          onPrint={() => handlePrint(selectedInvoice)}
          onClose={() => setSelectedInvoice(null)}
        />
      )}
    </motion.div>
  );
};

export default SupplierOrderInvoices;
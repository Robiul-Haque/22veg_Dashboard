import React, { useState } from "react";
import { Eye, ShieldAlert, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";
import { OrderHeader } from "./OrderHeader";
import { CreditRequestDetailView } from "./CreditRequestDetail";
import useCreditRequests from "../../hooks/useCreditRequests";
import type { CreditRequest, CreditRequestStatus, DisputeStatus } from "../../types/creditRequest";
import Tabs from "../ui/Tabs";
import { Pagination } from "../ui/Pagination";
import PdfActions, { pdfActionClass } from "../venueDashboard/orders/PdfActions";
import { generateInvoicePDF } from "../../lib/generateInvoicePDF";
import { toCreditNoteInvoiceMock } from "../../lib/orderInvoice";

const ease = [0.25, 0.1, 0.25, 1] as const;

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
  hidden: { opacity: 0, y: 6 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.18, delay: i * 0.04, ease } as Transition,
  }),
  exit: { opacity: 0, transition: { duration: 0.12 } as Transition },
};

const DISPUTE_BADGE: Record<DisputeStatus, { bg: string; text: string; border: string }> = {
  Pending: {
    bg: "bg-white",
    text: "text-[#D97706]",
    border: "border-[#FCD34D]",
  },
  "Solved by Admin": {
    bg: "bg-[#E8F5EE]",
    text: "text-[#013220]",
    border: "border-[#013220]/20",
  },
  Solved: {
    bg: "bg-[#E8F5EE]",
    text: "text-[#013220]",
    border: "border-[#013220]/20",
  },
};

const DisputeBadge: React.FC<{ status: DisputeStatus }> = ({ status }) => {
  const { bg, text, border } = DISPUTE_BADGE[status];
  return (<span className={cn("inline-flex items-center justify-center whitespace-nowrap", "rounded-full border px-4 py-1", "font-cormorant text-sm font-medium select-none", bg, text, border)}>{status}</span>);
};

// Credit Request Status Badge

const CREDIT_REQUEST_STATUS_BADGE: Record<CreditRequestStatus, { label: string; bg: string; text: string; border: string }> = {
  "Review Credit Request": {
    label: "Review",
    bg: "bg-[#FFF4E5]",
    text: "text-[#D97706]",
    border: "border-[#FBBF24]",
  },
  "Credit Rejected": {
    label: "Credit Rejected",
    bg: "bg-[#FFF0F0]",
    text: "text-[#E03137]",
    border: "border-[#F3ADAF]",
  },
  "Credit Note created": {
    label: "Approved",
    bg: "bg-[#E8F5EE]",
    text: "text-[#013220]",
    border: "border-[#013220]/20",
  },
};

const CreditRequestStatusBadge: React.FC<{ status: CreditRequestStatus }> = ({ status }) => {
  const badge = CREDIT_REQUEST_STATUS_BADGE[status] || {
    label: status,
    bg: "bg-white",
    text: "text-[#374151]",
    border: "border-[#E5E7EB]",
  };
  return (
    <span className={cn("inline-flex items-center justify-center whitespace-nowrap rounded-full border px-3 py-1 font-cormorant text-xs font-semibold select-none", badge.bg, badge.text, badge.border)}>
      {badge.label}
    </span>
  );
};

// Table header cell

const TH: React.FC<{ children: React.ReactNode; align?: "left" | "center" | "right"; className?: string }> = ({ children, align = "left", className }) => (
  <th className={cn("px-4 sm:px-6 py-3.5 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap", align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left", className)}>
    {children}
  </th>
);

// Table row

const TableRow: React.FC<{ request: CreditRequest; index: number; isLast: boolean; showDisputeStatus: boolean; onView: (r: CreditRequest) => void; onDownloadPdf: (r: CreditRequest) => void; }> = ({ request, index, isLast, showDisputeStatus, onView, onDownloadPdf }) => {
  const isApproved = request.status === "Credit Note created";

  return (
    <motion.tr
      custom={index}
      variants={rowVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={() => onView(request)}
      className={cn("group cursor-pointer transition-colors duration-150 hover:bg-[#FAFAFA]", !isLast && "border-b border-[#F0F0F0]")}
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

      {/* Status (All Credit Requests tab) or Dispute Status (Dispute tab) */}
      <td className="px-3.5 sm:px-5 py-4 text-center">
        <div className="flex items-center justify-center">
          {showDisputeStatus ? (request.disputeStatus ? (<DisputeBadge status={request.disputeStatus} />) : (<span className="font-cormorant text-sm text-[#9CA3AF]">—</span>)) : (<CreditRequestStatusBadge status={request.status} />)}
        </div>
      </td>

      {/* Action */}
      <td className="px-3.5 sm:px-5 pr-6 sm:pr-8 py-4 text-right" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-end">
          {isApproved ? (
            <PdfActions
              onView={() => onView(request)}
              onDownload={() => onDownloadPdf(request)}
            />
          ) : (
            <button
              type="button"
              onClick={() => onView(request)}
              title="View"
              aria-label={`View ${request.orderNumber}`}
              className={pdfActionClass}
            >
              <Eye className="h-4 w-4 shrink-0 transition-colors" />
            </button>
          )}
        </div>
      </td>
    </motion.tr>
  );
};

// Empty State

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

// Main Component

export const SupplierCreditRequests: React.FC = () => {
  const { tabs, activeTab, setActiveTab, requests, page, setPage, totalPages, isLoading } = useCreditRequests();
  const [selectedRequest, setSelectedRequest] = useState<CreditRequest | null>(null);
  const isDisputeTab = activeTab === "dispute";

  const handleDownloadPdf = async (request: CreditRequest) => {
    const invoice = toCreditNoteInvoiceMock(request);
    await generateInvoicePDF(invoice, { isSupplier: true, documentTitle: "CREDIT NOTE" });
  };

  return (
    <AnimatePresence mode="wait">
      {selectedRequest ? (
        /* Detail view */
        <CreditRequestDetailView
          key="credit-detail"
          request={selectedRequest}
          onBack={() => setSelectedRequest(null)}
        />
      ) : (
        /* Table list view */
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
          <section className="bg-white rounded-3xl p-4 sm:p-6 flex flex-col gap-6 border border-[#F4F4F4] shadow-xs">
            {/* Tab bar (Horizontally Scrollable on Mobile) */}
            <div className="overflow-x-auto scrollbar-none py-0.5">
              <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} className="w-full sm:w-auto" />
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs min-h-75">
              <div className="overflow-x-auto scrollbar-none">
                <table className="table-fixed w-full min-w-240 border-separate border-spacing-0 font-cormorant text-left">
                  <colgroup>
                    <col className="w-[14%]" />
                    <col className="w-[12%]" />
                    <col className="w-[18%]" />
                    <col className="w-[14%]" />
                    <col className="w-[10%]" />
                    <col className="w-[17%]" />
                    <col className="w-[15%]" />
                  </colgroup>
                  <thead>
                    <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                      <TH>Order ID</TH>
                      <TH>Date</TH>
                      <TH>Venue Name</TH>
                      <TH>Item</TH>
                      <TH>Amount</TH>
                      <TH align="center">
                        {isDisputeTab ? "Dispute Status" : "Status"}
                      </TH>
                      <TH align="right" className="pr-6 sm:pr-8">Action</TH>
                    </tr>
                  </thead>

                  {/* Table body */}
                  <tbody>
                    <AnimatePresence mode="wait">
                      {isLoading ? (
                        <tr>
                          <td colSpan={7} className="py-16 text-center">
                            <div className="flex flex-col items-center justify-center gap-2">
                              <Loader2 className="w-8 h-8 text-forest-green animate-spin" />
                              <p className="font-cormorant text-sm text-[#64748B]">Loading credit requests from server...</p>
                            </div>
                          </td>
                        </tr>
                      ) : requests.length > 0 ? (
                        requests.map((request, idx) => (
                          <TableRow
                            key={request.id}
                            request={request}
                            index={idx}
                            isLast={idx === requests.length - 1}
                            showDisputeStatus={isDisputeTab}
                            onView={setSelectedRequest}
                            onDownloadPdf={handleDownloadPdf}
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
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SupplierCreditRequests;
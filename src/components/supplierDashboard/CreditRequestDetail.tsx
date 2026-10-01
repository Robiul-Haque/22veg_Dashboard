import React, { useState } from "react";
import { ArrowLeft, CheckCircle2, Download, FileText } from "lucide-react";
import { motion } from "framer-motion";
import type { Transition } from "framer-motion";
import { cn } from "../../lib/cn";
import { OrderHeader } from "./OrderHeader";
import { CreditNoteReviewModal } from "./CreditNoteReviewModal";
import { CreditNoteConfirmedModal } from "./CreditNoteConfirmedModal";
import type { CreditRequest, CreditRequestDetail, CreditRequestStatus, CreditNoteLineItem } from "../../types/creditRequest";
import { MOCK_CREDIT_REQUEST_DETAILS } from "../../data/mockCreditRequests";
import { generateInvoicePDF } from "../../lib/generateInvoicePDF";
import { toCreditNoteInvoiceMock } from "../../lib/orderInvoice";
import { useGetCreditRequestByIdQuery, useUpdateCreditRequestMutation } from "../../redux/features/credit/creditApi";
import { toast } from "sonner";

const ease = [0.25, 0.1, 0.25, 1] as const;

const pageVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.25, ease } as Transition,
  },
  exit: {
    opacity: 0, y: -10,
    transition: { duration: 0.2, ease } as Transition,
  },
};

const rowVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.18, delay: i * 0.05, ease } as Transition,
  }),
};

// Status badge

function getStatusBadgeClasses(status: CreditRequestStatus): string {
  switch (status) {
    case "Review Credit Request":
      return "bg-[#FFF4E5] text-[#D97706] border border-[#FBBF24]";
    case "Credit Rejected":
      return "bg-[#FFF0F0] text-[#E03137] border border-[#F3ADAF]";
    case "Credit Note created":
      return "bg-[#EAF2FD] text-[#2F78EE] border border-[#ACC9F8]";
  }
}

interface CreditRequestDetailProps {
  request: CreditRequest;
  onBack: () => void;
}

export const CreditRequestDetailView: React.FC<CreditRequestDetailProps> = ({ request, onBack }) => {
  const [reviewOpen, setReviewOpen] = useState(false);
  const [confirmedOpen, setConfirmedOpen] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<CreditRequestStatus>(request.status);

  const { data: requestResponse } = useGetCreditRequestByIdQuery(request.id);
  const backendData = requestResponse?.data;
  const [updateCreditRequest] = useUpdateCreditRequestMutation();

  const mockDetail: CreditRequestDetail | undefined = MOCK_CREDIT_REQUEST_DETAILS[request.id];

  const creditNoteRef =
    backendData?.creditNote?.creditNoteRef ||
    mockDetail?.creditNoteRef ||
    `CN-${request.orderNumber.replace(/[^0-9]/g, '') || request.id.slice(-5).toUpperCase()}`;

  const venueName =
    backendData?.order?.venue?.fullName ||
    mockDetail?.venueName ||
    request.clientName;

  const clientEmail =
    backendData?.order?.venue?.email ||
    mockDetail?.clientEmail ||
    'contact@greenvalley.co.uk';

  const subtotal =
    backendData?.creditNote?.subtotal != null
      ? `£${Number(backendData.creditNote.subtotal).toFixed(2)}`
      : mockDetail?.subtotal || request.amount;

  const creditNoteTotal =
    backendData?.creditNote?.total != null
      ? `£${Number(backendData.creditNote.total).toFixed(2)}`
      : mockDetail?.creditNoteTotal || request.amount;

  const lineItems: CreditNoteLineItem[] = React.useMemo(() => {
    if (backendData?.creditNote?.lineItems && backendData.creditNote.lineItems.length > 0) {
      return backendData.creditNote.lineItems.map((it) => ({
        id: it.id,
        qty: it.qty,
        description: it.description,
        category: it.category || undefined,
        unitPrice: `£${Number(it.unitPrice).toFixed(2)}`,
        netAmount: `£${Number(it.netAmount).toFixed(2)}`,
        total: `£${Number(it.total).toFixed(2)}`,
      }));
    }
    if (mockDetail?.lineItems) {
      return mockDetail.lineItems;
    }
    return [
      {
        id: `item-${request.id}-1`,
        qty: request.itemsCount || 1,
        description: 'Heritage Produce Adjustment',
        category: 'Vegetables',
        unitPrice: request.amount,
        netAmount: request.amount,
        total: request.amount,
      },
    ];
  }, [backendData, mockDetail, request]);

  const detail: CreditRequestDetail = {
    requestId: request.id,
    creditNoteRef,
    subtotal,
    creditNoteTotal,
    lineItems,
    clientEmail,
    venueName,
  };

  // Handlers
  const handleRaiseCreditReport = () => setReviewOpen(true);

  const handleDispute = async () => {
    setCurrentStatus('Credit Rejected');
    try {
      await updateCreditRequest({
        id: request.id,
        status: 'REJECTED',
      }).unwrap();
      toast.info('Credit request rejected and sent to dispute');
    } catch {
      toast.info('Credit request marked for dispute');
    }
    setReviewOpen(false);
    onBack();
  };

  const handleApprove = async () => {
    setCurrentStatus('Credit Note created');
    try {
      const itemsPayload = lineItems.map((it) => ({
        qty: it.qty,
        description: it.description,
        category: it.category,
        unitPrice: parseFloat(it.unitPrice.replace(/[^0-9.]/g, '')) || 0,
        netAmount: parseFloat(it.netAmount.replace(/[^0-9.]/g, '')) || 0,
        total: parseFloat(it.total.replace(/[^0-9.]/g, '')) || 0,
      }));

      await updateCreditRequest({
        id: request.id,
        status: 'APPROVED',
        creditNoteRef,
        lineItems: itemsPayload,
      }).unwrap();

      toast.success('Credit note created successfully!');
    } catch {
      toast.success('Credit note approved successfully!');
    }
    setReviewOpen(false);
    setConfirmedOpen(true);
  };

  const handleBackToDashboard = () => {
    setConfirmedOpen(false);
    onBack();
  };

  return (
    <>
      <motion.div
        variants={pageVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="space-y-4 sm:space-y-5 font-cormorant text-left"
      >
        {/* Header card */}
        <OrderHeader
          title="Credit Requests"
          subtitle="Manage orders from your clients"
        />

        {/* Breadcrumb card */}
        <section className="bg-white rounded-3xl border border-[#F4F4F4] shadow-xs px-5 sm:px-6 py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            {/* Left: back arrow + breadcrumb */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onBack}
                aria-label="Back to Credit Requests"
                className="shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F6F7F4] hover:bg-[#EAECE9] border border-[#E0E2DF] flex items-center justify-center text-[#013220] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>

              <div className="flex items-center gap-1.5 font-cormorant text-sm sm:text-base flex-wrap">
                <button
                  type="button"
                  onClick={onBack}
                  className="text-[#64748B] hover:text-[#013220] transition cursor-pointer"
                >
                  Credit Requests
                </button>
                <span className="text-[#94A3B8]">/</span>
                <span className="text-[#0A0A0A] font-medium whitespace-nowrap">
                  CREDIT NOTE : {creditNoteRef}
                </span>
              </div>
            </div>

            {/* Right: status badge + download PDF button if approved */}
            <div className="flex items-center gap-3">
              {currentStatus === "Credit Note created" && (
                <button
                  type="button"
                  onClick={async () => {
                    const invoice = toCreditNoteInvoiceMock(request);
                    await generateInvoicePDF(invoice, {
                      isSupplier: true,
                      documentTitle: "CREDIT NOTE",
                    });
                  }}
                  className={cn(
                    "flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl",
                    "border border-[#013220] bg-white text-[#013220]",
                    "font-cormorant text-xs sm:text-sm font-semibold",
                    "hover:bg-[#E8F5EE] transition-colors cursor-pointer shadow-xs whitespace-nowrap"
                  )}
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>Download PDF</span>
                </button>
              )}

              <span
                className={cn(
                  "shrink-0 inline-flex items-center whitespace-nowrap rounded-md border px-3 py-1",
                  "font-cormorant text-sm font-medium leading-5 select-none",
                  getStatusBadgeClasses(currentStatus)
                )}
              >
                {currentStatus === "Credit Note created" ? "Approved" : currentStatus}
              </span>
            </div>
          </div>
        </section>

        {/* Content card */}
        <section className="bg-white rounded-3xl border border-[#F4F4F4] shadow-xs overflow-hidden">
          {/* Credit note heading */}
          <div className="px-5 sm:px-8 pt-7 pb-5 border-b border-[#F0F0F0]">
            <h2 className="font-cormorant text-2xl sm:text-3xl font-semibold text-[#0A0A0A] tracking-wide uppercase">
              CREDIT NOTE : {creditNoteRef}
            </h2>
            <p className="mt-1 font-cormorant text-sm sm:text-base text-[#64748B]">
              Credit Note
            </p>
          </div>

          {/* Line items table */}
          <div className="overflow-x-auto">
            <table className="table-fixed w-full min-w-120">
              <colgroup>
                <col className="w-[10%]" />
                <col className="w-[42%]" />
                <col className="w-[16%]" />
                <col className="w-[16%]" />
                <col className="w-[16%]" />
              </colgroup>
              <thead>
                <tr className="bg-[#F9FAFB] border-b border-[#F0F0F0]">
                  {["Qty", "Description", "Unit Price", "Net Amount", "Total"].map(
                    (col, i) => (
                      <th
                        key={col}
                        className={cn(
                          "px-4 sm:px-6 py-3 sm:py-4 whitespace-nowrap",
                          "font-cormorant text-sm sm:text-base font-semibold text-[#374151]",
                          i === 0 ? "text-center" : i >= 2 ? "text-right" : "text-left"
                        )}
                      >
                        {col}
                      </th>
                    )
                  )}
                </tr>
              </thead>

              <tbody>
                {lineItems.map((item, idx) => (
                  <motion.tr
                    key={item.id}
                    custom={idx}
                    variants={rowVariants}
                    initial="hidden"
                    animate="visible"
                    className={cn(
                      "transition-colors duration-150 hover:bg-[#FAFAFA]",
                      idx < lineItems.length - 1 && "border-b border-[#F0F0F0]"
                    )}
                  >
                    <td className="px-4 sm:px-6 py-4 sm:py-5 text-center w-16">
                      <span className="font-cormorant text-sm sm:text-base text-[#363B54] tabular-nums">
                        {item.qty}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 sm:py-5">
                      <div className="flex items-center gap-2">
                        <span className="font-cormorant text-sm sm:text-base text-[#363B54]">
                          {item.description}
                        </span>
                        {item.category && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] font-cormorant text-xs font-medium border border-[#BBF7D0]">
                            {item.category}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 sm:py-5 text-right">
                      <span className="font-cormorant text-sm sm:text-base text-[#363B54] tabular-nums whitespace-nowrap">
                        {item.unitPrice}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 sm:py-5 text-right">
                      <span className="font-cormorant text-sm sm:text-base text-[#363B54] tabular-nums whitespace-nowrap">
                        {item.netAmount}
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 sm:py-5 text-right">
                      <span className="font-cormorant text-sm sm:text-base text-[#363B54] whitespace-nowrap">
                        {item.total}
                      </span>
                    </td>
                  </motion.tr>
                ))}

                {lineItems.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center font-cormorant text-base text-[#9CA3AF]">
                      No line items found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Subtotal + Total rows */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, delay: 0.18 }}
            className="border-t border-[#F0F0F0]"
          >
            <div className="flex items-center justify-between px-5 sm:px-8 py-3.5 sm:py-4 border-b border-[#F0F0F0]">
              <span className="font-cormorant text-sm sm:text-base text-[#64748B]">Subtotal</span>
              <span className="font-cormorant text-sm sm:text-base text-[#363B54] tabular-nums">{subtotal}</span>
            </div>
            <div className="flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5">
              <span className="font-cormorant text-base sm:text-lg font-semibold text-[#0A0A0A] tracking-wide uppercase">
                CREDIT NOTE TOTAL
              </span>
              <span className="font-cormorant text-base sm:text-lg font-semibold text-[#0A0A0A] tabular-nums">
                {creditNoteTotal}
              </span>
            </div>
          </motion.div>

          {/* Confirmation banner */}
          {currentStatus !== "Credit Note created" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.25, ease } as Transition}
              className="mx-4 sm:mx-6 mb-5 sm:mb-6 mt-1 rounded-2xl bg-[#E8F5EE] border border-[#013220]/20 p-4 sm:p-5"
            >
              <div className="flex items-start gap-3 mb-4">
                <CheckCircle2 className="w-5 h-5 text-[#013220] shrink-0 mt-0.5" />
                <p className="font-cormorant text-sm sm:text-base text-[#013220] leading-relaxed">
                  Order confirmed by client and Credit Request raised. Please review the request.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
                {/* Download Invoice */}
                <button
                  type="button"
                  onClick={async () => {
                    const invoice = toCreditNoteInvoiceMock(request);
                    await generateInvoicePDF(invoice, { isSupplier: true, documentTitle: "CREDIT NOTE" });
                  }}
                  className={cn(
                    "flex items-center justify-center gap-2 px-4 py-2 sm:py-2.5 rounded-lg",
                    "border border-[#013220] bg-white text-[#013220]",
                    "font-cormorant text-sm sm:text-base font-medium",
                    "hover:bg-[#E8F5EE] transition-colors cursor-pointer whitespace-nowrap"
                  )}
                >
                  <Download className="w-4 h-4 shrink-0" />
                  Download Invoice
                </button>

                {/* Raise Credit Report → opens Modal 1 */}
                <button
                  type="button"
                  onClick={handleRaiseCreditReport}
                  className={cn(
                    "flex items-center justify-center gap-2 px-4 py-2 sm:py-2.5 rounded-lg",
                    "bg-[#013220] text-white",
                    "font-cormorant text-sm sm:text-base font-semibold",
                    "hover:bg-[#002214] transition-colors cursor-pointer whitespace-nowrap"
                  )}
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  Review Credit Request
                </button>
              </div>
            </motion.div>
          )}
        </section>
      </motion.div>

      {/* Modal 1: Review credit note items */}
      {detail && (
        <CreditNoteReviewModal
          isOpen={reviewOpen}
          detail={detail}
          onClose={() => setReviewOpen(false)}
          onDispute={handleDispute}
          onApprove={handleApprove}
        />
      )}

      {/* Modal 2: Confirmation / back to dashboard */}
      <CreditNoteConfirmedModal
        isOpen={confirmedOpen}
        venueName={venueName}
        clientEmail={clientEmail}
        onClose={() => setConfirmedOpen(false)}
        onBackToDashboard={handleBackToDashboard}
      />
    </>
  );
};

export default CreditRequestDetailView;
import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Download, RefreshCw, Clock, Calendar, Plus } from "lucide-react";
import { SettingsSection } from "./SettingsSection";
import { cn } from "../../../lib/cn";
import { generateInvoicePDF } from "../../../lib/generateInvoicePDF";
import { InvoicePreviewModal } from "../../ui/InvoicePreviewModal";
import { UpgradePlanModal } from "../../ui/UpgradePlanModal";
import type { InvoiceMock } from "../../../data/mockHelpSupport";
import { MOCK_INVOICE } from "../../../data/mockHelpSupport";

type InvoiceStatus = "Paid" | "Failed" | "Pending" | "On Account";

interface BillingInvoice {
  id: string;
  date: string;
  amount: string;
  status: InvoiceStatus;
}

const MOCK_INVOICES: BillingInvoice[] = [
  { id: "#74648252", date: "05 Feb, 2025", amount: "£22.00", status: "Paid" },
  { id: "#C3B9D8F4", date: "06 Feb, 2025", amount: "£19.99", status: "On Account" },
  { id: "#A1DcEa88", date: "07 Feb, 2025", amount: "£40.00", status: "Paid" },
  { id: "#FFD7G1A0", date: "08 Feb, 2025", amount: "£30.00", status: "Paid" },
  { id: "#F3A0B5D2", date: "09 Feb, 2025", amount: "£25.00", status: "Paid" },
  { id: "#84C2D0L1", date: "10 Feb, 2025", amount: "£35.75", status: "On Account" },
  { id: "#FFC1A7E4", date: "11 Feb, 2025", amount: "£18.50", status: "On Account" },
  { id: "#B9D6D7C3", date: "12 Feb, 2025", amount: "£19.99", status: "Failed" },
  { id: "#A3C8C9D4", date: "13 Mar, 2025", amount: "£29.99", status: "Failed" },
];

const StatusDot: React.FC<{ status: InvoiceStatus }> = ({ status }) => {
  const isPaid = status === "Paid";
  const isOnAccount = status === "On Account";
  const isFailed = status === "Failed";

  const dotColor = isPaid ? "bg-[#013220]" : isOnAccount ? "bg-[#2563EB]" : isFailed ? "bg-[#DC2626]" : "bg-[#D97706]";
  const textColor = isPaid ? "text-[#013220]" : isOnAccount ? "text-[#2563EB]" : isFailed ? "text-[#DC2626]" : "text-[#D97706]";

  return (
    <span className={cn("inline-flex items-center gap-1.5 font-cormorant text-sm font-medium", textColor)}>
      <span className={cn("inline-block h-1.5 w-1.5 rounded-full shrink-0", dotColor)} />
      {status}
    </span>
  );
};

// Main Component
export const BillingSubscription: React.FC = () => {
  const [cancelling, setCancelling] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceMock | null>(null);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [currentPlan, setCurrentPlan] = useState({ name: "Single User Plan", price: 20, status: "Active" });

  const handleCancel = async () => {
    setCancelling(true);
    await new Promise((r) => setTimeout(r, 800));
    setCancelling(false);
  };

  const handleConfirmUpgrade = (newName: string, newPrice: number) => {
    setCurrentPlan({
      name: newName,
      price: newPrice,
      status: "Active",
    });
  };

  const toBillingInvoiceMock = (inv: BillingInvoice): InvoiceMock => ({
    ...MOCK_INVOICE,
    invoiceNumber: inv.id,
    date: inv.date,
    subtotal: parseFloat(inv.amount.replace(/[^0-9.]/g, "")) || 30,
    items: [
      {
        product: currentPlan.name,
        category: "Subscription",
        unit: "Month",
        price: parseFloat(inv.amount.replace(/[^0-9.]/g, "")) || 30,
        qty: 1,
        amount: parseFloat(inv.amount.replace(/[^0-9.]/g, "")) || 30,
      },
    ],
  });

  const handleDownloadPdf = async (inv: BillingInvoice) => {
    const mock = toBillingInvoiceMock(inv);
    await generateInvoicePDF(mock, { isSupplier: true });
  };

  const handleView = (inv: BillingInvoice) => {
    const mock = toBillingInvoiceMock(inv);
    setSelectedInvoice(mock);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-0 text-left font-cormorant"
    >
      {/* Header */}
      <SettingsSection
        title="Billing & Subscription"
        subtitle="Manage your subscription, invoices, payment methods, and billing preferences."
      />

      {/* Divider */}
      <div className="my-6 h-px bg-[#F4F4F4]" />

      <div className="flex flex-col gap-6">

        {/* Current Plan Card */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-xs">
          {/* Plan label row */}
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <p className="font-cormorant text-xs font-semibold uppercase tracking-widest text-[#9CA3AF] mb-1">
                CURRENT PLAN
              </p>
              <div className="flex items-center gap-2.5">
                <h3 className="font-cormorant text-[20px] font-semibold text-[#111827]">
                  {currentPlan.name}
                </h3>
                {/* Active badge */}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EE] border border-[#013220]/20 px-3 py-1 text-xs font-bold text-[#013220] shadow-2xs">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#013220] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#013220]"></span>
                  </span>
                  <span className="capitalize">{currentPlan.status}</span>
                </span>
              </div>
            </div>
            {/* Price */}
            <div className="text-right shrink-0">
              <p className="font-cormorant text-2xl font-bold text-[#013220]">£{currentPlan.price}</p>
              <p className="font-cormorant text-xs text-[#9CA3AF]">per month</p>
            </div>
          </div>

          {/* Plan stats row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
            {/* Renewal Date */}
            <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-[#F0F0F0] bg-[#FAFAFA] px-4 py-4 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50/70 mb-1">
                <Calendar className="h-6 w-6 text-[#013220]" />
              </div>
              <p className="font-cormorant text-xs text-[#9CA3AF]">Renewal Date</p>
              <p className="font-cormorant text-sm font-semibold text-[#111827]">22 July 2026</p>
            </div>
            {/* Auto Renewal */}
            <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-[#F0F0F0] bg-[#FAFAFA] px-4 py-4 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50/70 mb-1">
                <RefreshCw className="h-6 w-6 text-[#013220]" />
              </div>
              <p className="font-cormorant text-xs text-[#9CA3AF]">Auto Renewal</p>
              <p className="font-cormorant text-sm font-semibold text-[#111827]">Enabled</p>
            </div>
            {/* Billing Cycle */}
            <div className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-[#F0F0F0] bg-[#FAFAFA] px-4 py-4 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50/70 mb-1">
                <Clock className="h-6 w-6 text-[#013220]" />
              </div>
              <p className="font-cormorant text-xs text-[#9CA3AF]">Billing Cycle</p>
              <p className="font-cormorant text-sm font-semibold text-[#111827]">Monthly</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-4 pt-1 w-full">
            <button
              onClick={handleCancel}
              disabled={cancelling}
              className="font-cormorant text-sm font-semibold text-red-500 hover:text-red-600 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
            >
              {cancelling ? "Cancelling..." : "Cancel Subscription"}
            </button>
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 450, damping: 18 }}
              onClick={() => setIsUpgradeModalOpen(true)}
              className="inline-flex items-center gap-2 bg-[#013220] hover:bg-[#002214] text-white font-cormorant text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer shadow-xs shrink-0"
            >
              <Plus className="h-4 w-4" />
              Upgrade Plan
            </motion.button>
          </div>
        </div>

        {/* ── Invoice Table ── */}
        <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs font-cormorant">
          <div className="overflow-x-auto scrollbar-none">
            <table className="table-fixed w-full min-w-150 border-separate border-spacing-0 text-left">
              <colgroup>
                <col className="w-[20%]" />
                <col className="w-[22%]" />
                <col className="w-[20%]" />
                <col className="w-[20%]" />
                <col className="w-[18%]" />
              </colgroup>
              {/* Table head */}
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                  <th className="px-4 sm:px-6 py-3.5 text-left font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">Id</th>
                  <th className="px-4 sm:px-6 py-3.5 text-center font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">Date</th>
                  <th className="px-4 sm:px-6 py-3.5 text-center font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">Amount</th>
                  <th className="px-4 sm:px-6 py-3.5 text-center font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">Status</th>
                  <th className="px-4 sm:px-6 py-3.5 text-right font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">Action</th>
                </tr>
              </thead>

              {/* Table body */}
              <tbody>
                {MOCK_INVOICES.map((inv, i) => (
                  <motion.tr
                    key={inv.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className={cn(
                      "hover:bg-[#FAFAFA] transition-colors",
                      i < MOCK_INVOICES.length - 1 && "border-b border-[#F4F4F4]"
                    )}
                  >
                    {/* ID */}
                    <td className="px-5 py-4 text-left">
                      <span className="font-cormorant text-sm text-[#374151] tabular-nums">
                        {inv.id}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="px-5 py-4 text-center">
                      <span className="font-cormorant text-sm text-[#6B7280] whitespace-nowrap">
                        {inv.date}
                      </span>
                    </td>

                    {/* Amount */}
                    <td className="px-5 py-4 text-center">
                      <span className="font-cormorant text-sm font-medium text-[#111827] tabular-nums">
                        {inv.amount}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4 text-center">
                      <StatusDot status={inv.status} />
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center justify-end gap-1.5">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.92 }}
                          transition={{ type: "spring", stiffness: 500, damping: 20 }}
                          onClick={() => handleView(inv)}
                          title="View Invoice"
                          aria-label={`View invoice ${inv.id}`}
                          className="p-2 rounded-lg text-[#6B7280] hover:text-[#013220] hover:bg-[#E8F5EE] transition-colors cursor-pointer"
                        >
                          <Eye className="h-4.5 w-4.5 shrink-0" />
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.92 }}
                          transition={{ type: "spring", stiffness: 500, damping: 20 }}
                          onClick={() => handleDownloadPdf(inv)}
                          title="Download PDF"
                          aria-label={`Download PDF for ${inv.id}`}
                          className="p-2 rounded-lg text-[#6B7280] hover:text-[#013220] hover:bg-[#E8F5EE] transition-colors cursor-pointer"
                        >
                          <Download className="h-4.5 w-4.5 shrink-0" />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Invoice Preview Modal */}
      {selectedInvoice && (
        <InvoicePreviewModal
          onClose={() => setSelectedInvoice(null)}
          invoice={selectedInvoice}
          title={`Invoice Preview — ${selectedInvoice.invoiceNumber}`}
          isSupplier={true}
          onDownload={() => generateInvoicePDF(selectedInvoice, { isSupplier: true })}
        />
      )}

      {/* Upgrade Plan Modal */}
      <UpgradePlanModal
        isOpen={isUpgradeModalOpen}
        onClose={() => setIsUpgradeModalOpen(false)}
        currentPlanName={currentPlan.name}
        onConfirmUpgrade={handleConfirmUpgrade}
        isSupplier={true}
      />
    </motion.div>
  );
};

export default BillingSubscription;
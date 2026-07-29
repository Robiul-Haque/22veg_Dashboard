import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Download, RefreshCw, Clock, Calendar, Plus } from "lucide-react";
import { SettingsSection } from "./SettingsSection";
import { cn } from "../../../lib/cn";

// ─── Types ────────────────────────────────────────────────────────────────────

type InvoiceStatus = "Paid" | "Failed" | "Pending";

interface BillingInvoice {
  id: string;
  date: string;
  amount: string;
  status: InvoiceStatus;
}

// ─── Mock data — matches screenshot exactly ───────────────────────────────────

const MOCK_INVOICES: BillingInvoice[] = [
  { id: "#74648252",  date: "05 Feb, 2025", amount: "£22.00", status: "Paid" },
  { id: "#C3B9D8F4",  date: "06 Feb, 2025", amount: "£19.99", status: "Failed" },
  { id: "#A1DcEa88",  date: "07 Feb, 2025", amount: "£40.00", status: "Paid" },
  { id: "#FFD7G1A0",  date: "08 Feb, 2025", amount: "£30.00", status: "Paid" },
  { id: "#F3A0B5D2",  date: "09 Feb, 2025", amount: "£25.00", status: "Paid" },
  { id: "#84C2D0L1",  date: "10 Feb, 2025", amount: "£35.75", status: "Paid" },
  { id: "#FFC1A7E4",  date: "11 Feb, 2025", amount: "£18.50", status: "Failed" },
  { id: "#B9D6D7C3",  date: "12 Feb, 2025", amount: "£19.99", status: "Failed" },
  { id: "#A3C8C9D4",  date: "13 Mar, 2025", amount: "£29.99", status: "Failed" },
];

// ─── Status Badge ─────────────────────────────────────────────────────────────

const StatusDot: React.FC<{ status: InvoiceStatus }> = ({ status }) => {
  const dotColor =
    status === "Paid"
      ? "bg-[#16A34A]"
      : status === "Failed"
      ? "bg-[#DC2626]"
      : "bg-[#D97706]";
  const textColor =
    status === "Paid"
      ? "text-[#16A34A]"
      : status === "Failed"
      ? "text-[#DC2626]"
      : "text-[#D97706]";

  return (
    <span className={cn("inline-flex items-center gap-1.5 font-cormorant text-sm", textColor)}>
      <span className={cn("inline-block h-1.5 w-1.5 rounded-full shrink-0", dotColor)} />
      {status}
    </span>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

export const BillingSubscription: React.FC = () => {
  const [cancelling, setCancelling] = useState(false);

  const handleCancel = async () => {
    setCancelling(true);
    // TODO: connect to API
    await new Promise((r) => setTimeout(r, 800));
    setCancelling(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-0"
    >
      {/* Header */}
      <SettingsSection
        title="Billing & Subscription"
        subtitle="Manage your subscription, invoices, payment methods, and billing preferences."
      />

      {/* Divider */}
      <div className="my-6 h-px bg-[#F4F4F4]" />

      <div className="flex flex-col gap-6">

        {/* ── Current Plan Card ── */}
        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6">
          {/* Plan label row */}
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <p className="font-cormorant text-xs font-semibold uppercase tracking-widest text-[#9CA3AF] mb-1">
                Current Plan
              </p>
              <div className="flex items-center gap-2.5">
                <h3 className="font-cormorant text-[18px] font-semibold text-[#111827]">
                  Supplier Single User Plan
                </h3>
                {/* Active badge */}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] px-2.5 py-0.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                  <span className="font-cormorant text-xs font-semibold text-[#16A34A]">Active</span>
                </span>
              </div>
            </div>
            {/* Price */}
            <div className="text-right shrink-0">
              <p className="font-cormorant text-2xl font-bold text-[#013220]">£30</p>
              <p className="font-cormorant text-xs text-[#9CA3AF]">per month</p>
            </div>
          </div>

          {/* Plan stats row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
            {/* Renewal Date */}
            <div className="flex flex-col items-center gap-1.5 rounded-xl border border-[#F0F0F0] bg-[#FAFAFA] px-4 py-3.5">
              <Calendar className="h-4 w-4 text-[#6B7280]" />
              <p className="font-cormorant text-xs text-[#9CA3AF]">Renewal Date</p>
              <p className="font-cormorant text-sm font-semibold text-[#111827]">22 July 2026</p>
            </div>
            {/* Auto Renewal */}
            <div className="flex flex-col items-center gap-1.5 rounded-xl border border-[#F0F0F0] bg-[#FAFAFA] px-4 py-3.5">
              <RefreshCw className="h-4 w-4 text-[#6B7280]" />
              <p className="font-cormorant text-xs text-[#9CA3AF]">Auto Renewal</p>
              <p className="font-cormorant text-sm font-semibold text-[#111827]">Enabled</p>
            </div>
            {/* Billing Cycle */}
            <div className="flex flex-col items-center gap-1.5 rounded-xl border border-[#F0F0F0] bg-[#FAFAFA] px-4 py-3.5">
              <Clock className="h-4 w-4 text-[#6B7280]" />
              <p className="font-cormorant text-xs text-[#9CA3AF]">Billing Cycle</p>
              <p className="font-cormorant text-sm font-semibold text-[#111827]">Monthly</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3">
            <button
              onClick={handleCancel}
              disabled={cancelling}
              className="font-cormorant text-sm font-semibold text-red-500 hover:text-red-600 transition-colors disabled:opacity-50"
            >
              {cancelling ? "Cancelling..." : "Cancel Subscription"}
            </button>
            <button className="inline-flex items-center gap-2 bg-[#013220] hover:bg-[#002214] text-white font-cormorant text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors">
              <Plus className="h-4 w-4" />
              Upgrade Plan
            </button>
          </div>
        </div>

        {/* ── Invoice Table ── */}
        <div className="overflow-x-auto rounded-2xl border border-[#E5E7EB]">
          <table className="w-full min-w-[560px] border-collapse">
            {/* Table head */}
            <thead>
              <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
                {["ID", "Date", "Amount", "Status", "Action"].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-3.5 text-center font-cormorant text-sm font-semibold text-[#374151] whitespace-nowrap first:text-left"
                  >
                    {h}
                  </th>
                ))}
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
                  <td className="px-5 py-3.5">
                    <span className="font-cormorant text-sm text-[#374151] tabular-nums">
                      {inv.id}
                    </span>
                  </td>
                  {/* Date */}
                  <td className="px-5 py-3.5 text-center">
                    <span className="font-cormorant text-sm text-[#6B7280] whitespace-nowrap">
                      {inv.date}
                    </span>
                  </td>
                  {/* Amount */}
                  <td className="px-5 py-3.5 text-center">
                    <span className="font-cormorant text-sm font-semibold text-[#111827] tabular-nums">
                      {inv.amount}
                    </span>
                  </td>
                  {/* Status */}
                  <td className="px-5 py-3.5 text-center">
                    <StatusDot status={inv.status} />
                  </td>
                  {/* Actions */}
                  <td className="px-5 py-3.5 text-center">
                    <div className="flex items-center justify-center gap-4">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 500, damping: 20 }}
                        className="inline-flex items-center gap-1.5 font-cormorant text-sm text-[#374151] hover:text-[#013220] transition-colors"
                        aria-label={`View invoice ${inv.id}`}
                      >
                        <Eye className="h-4 w-4 shrink-0" />
                        <span>View</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 500, damping: 20 }}
                        className="inline-flex items-center gap-1.5 font-cormorant text-sm text-[#374151] hover:text-[#013220] transition-colors"
                        aria-label={`Download PDF for ${inv.id}`}
                      >
                        <Download className="h-4 w-4 shrink-0" />
                        <span>PDF</span>
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};

export default BillingSubscription;

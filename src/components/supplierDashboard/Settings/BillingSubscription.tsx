import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Eye, Download, RefreshCw, Clock, Calendar, Plus } from "lucide-react";
import { toast } from "sonner";
import Loading from "../../ui/Loading";
import { SettingsSection } from "./SettingsSection";
import { cn } from "../../../lib/cn";
import { generateInvoicePDF } from "../../../lib/generateInvoicePDF";
import { InvoicePreviewModal } from "../../ui/InvoicePreviewModal";
import { UpgradePlanModal } from "../../ui/UpgradePlanModal";
import { showErrorToast } from "../../../utils/toastError";
import type { InvoiceMock } from "../../../data/mockHelpSupport";
import { MOCK_INVOICE } from "../../../data/mockHelpSupport";
import {
  useGetBillingSubscriptionQuery,
  useUpgradeBillingPlanMutation,
  useCancelBillingSubscriptionMutation,
} from "../../../redux/features/settings/supplierSettingsApi";
import type { BillingInvoiceItem, BillingInfoCard } from "../../../types/supplierSettings";

const StatusDot: React.FC<{ status: string }> = ({ status }) => {
  const isPaid = status === "Paid" || status === "ACTIVE";
  const isOnAccount = status === "On Account";
  const isFailed = status === "Failed" || status === "CANCELLED";

  const dotColor = isPaid
    ? "bg-[#013220]"
    : isOnAccount
    ? "bg-[#2563EB]"
    : isFailed
    ? "bg-[#DC2626]"
    : "bg-[#D97706]";
  const textColor = isPaid
    ? "text-[#013220]"
    : isOnAccount
    ? "text-[#2563EB]"
    : isFailed
    ? "text-[#DC2626]"
    : "text-[#D97706]";

  return (
    <span className={cn("inline-flex items-center gap-1.5 font-cormorant text-sm font-medium", textColor)}>
      <span className={cn("inline-block h-1.5 w-1.5 rounded-full shrink-0", dotColor)} />
      {status}
    </span>
  );
};

export const BillingSubscription: React.FC = () => {
  const { data: response, isLoading } = useGetBillingSubscriptionQuery();
  const [upgradePlanMutation] = useUpgradeBillingPlanMutation();
  const [cancelSubscriptionMutation, { isLoading: cancelling }] = useCancelBillingSubscriptionMutation();

  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceMock | null>(null);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);

  const [currentPlan, setCurrentPlan] = useState({
    name: "Supplier Commission (3%)",
    price: 0,
    status: "ACTIVE",
  });

  const [infoCards, setInfoCards] = useState<BillingInfoCard[]>([]);

  const [invoices, setInvoices] = useState<BillingInvoiceItem[]>([]);

  useEffect(() => {
    if (response?.data) {
      const b = response.data;
      if (b.plan) {
        setCurrentPlan({
          name: b.plan.name || "Supplier Plan",
          price: Number(b.plan.price) || 0,
          status: b.plan.status || "ACTIVE",
        });
      }
      if (b.infoCards && Array.isArray(b.infoCards) && b.infoCards.length > 0) {
        setInfoCards(b.infoCards);
      } else {
        const nextMonth = new Date();
        nextMonth.setMonth(nextMonth.getMonth() + 1);
        const formattedDate = nextMonth.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        });
        setInfoCards([
          { id: 1, label: "Renewal Date", value: (b as any).renewalDate || formattedDate },
          { id: 2, label: "Auto Renewal", value: (b as any).autoRenewal === false ? "Disabled" : "Enabled" },
          { id: 3, label: "Billing Cycle", value: (b as any).billingCycle || "Monthly" },
        ]);
      }
      if (b.invoices && Array.isArray(b.invoices)) {
        setInvoices(b.invoices);
      }
    }
  }, [response]);

  const handleCancel = async () => {
    if (!confirm("Are you sure you want to cancel your subscription?")) return;
    try {
      await cancelSubscriptionMutation().unwrap();
      toast.success("Subscription cancelled successfully");
    } catch (error) {
      showErrorToast(error, "Failed to cancel subscription");
    }
  };

  const handleConfirmUpgrade = async (newName: string, newPrice: number) => {
    try {
      await upgradePlanMutation({ planName: newName, price: newPrice }).unwrap();
      setCurrentPlan({
        name: newName,
        price: newPrice,
        status: "ACTIVE",
      });
      toast.success(`Successfully upgraded to ${newName}!`);
    } catch (error) {
      showErrorToast(error, "Failed to upgrade plan");
    }
  };

  const toBillingInvoiceMock = (inv: BillingInvoiceItem): InvoiceMock => ({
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

  const handleDownloadPdf = async (inv: BillingInvoiceItem) => {
    const mock = toBillingInvoiceMock(inv);
    await generateInvoicePDF(mock, { isSupplier: true });
  };

  const handleView = (inv: BillingInvoiceItem) => {
    const mock = toBillingInvoiceMock(inv);
    setSelectedInvoice(mock);
  };

  if (isLoading) {
    return <Loading />;
  }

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
          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <p className="font-cormorant text-xs font-semibold uppercase tracking-widest text-[#9CA3AF] mb-1">
                CURRENT PLAN
              </p>
              <div className="flex items-center gap-2.5">
                <h3 className="font-cormorant text-[20px] font-semibold text-[#111827]">
                  {currentPlan.name}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EE] border border-[#013220]/20 px-3 py-1 text-xs font-bold text-[#013220] shadow-2xs">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#013220] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#013220]"></span>
                  </span>
                  <span className="capitalize">{currentPlan.status}</span>
                </span>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="font-cormorant text-2xl font-bold text-[#013220]">
                {currentPlan.price === 0 ? "Commission Based" : `£${currentPlan.price}`}
              </p>
              <p className="font-cormorant text-xs text-[#9CA3AF]">
                {currentPlan.price === 0 ? "per transaction" : "per month"}
              </p>
            </div>
          </div>

          {/* Plan stats row */}
          {infoCards.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
              {infoCards.map((card) => {
                const Icon =
                  card.label.toLowerCase().includes("date") || card.label.toLowerCase().includes("renewal")
                    ? Calendar
                    : card.label.toLowerCase().includes("auto")
                    ? RefreshCw
                    : Clock;
                return (
                  <div
                    key={card.id}
                    className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-[#F0F0F0] bg-[#FAFAFA] px-4 py-4 text-center"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50/70 mb-1">
                      <Icon className="h-6 w-6 text-[#013220]" />
                    </div>
                    <p className="font-cormorant text-xs text-[#9CA3AF]">{card.label}</p>
                    <p className="font-cormorant text-sm font-semibold text-[#111827]">{card.value}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-4 pt-1 w-full">
            <button
              onClick={handleCancel}
              disabled={cancelling || currentPlan.status === "CANCELLED"}
              className="font-cormorant text-sm font-semibold text-red-500 hover:text-red-600 transition-colors disabled:opacity-50 cursor-pointer shrink-0"
            >
              {cancelling ? "Cancelling..." : currentPlan.status === "CANCELLED" ? "Subscription Cancelled" : "Cancel Subscription"}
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

        {/* Invoice Table */}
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
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                  <th className="px-4 sm:px-6 py-3.5 text-left font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">Id</th>
                  <th className="px-4 sm:px-6 py-3.5 text-center font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">Date</th>
                  <th className="px-4 sm:px-6 py-3.5 text-center font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">Amount</th>
                  <th className="px-4 sm:px-6 py-3.5 text-center font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">Status</th>
                  <th className="px-4 sm:px-6 pr-6 sm:pr-8 py-3.5 text-right font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">Action</th>
                </tr>
              </thead>
              <tbody>
                {invoices.length > 0 ? (
                  invoices.map((inv, i) => (
                    <motion.tr
                      key={inv.id}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className={cn(
                        "hover:bg-[#FAFAFA] transition-colors",
                        i < invoices.length - 1 && "border-b border-[#F4F4F4]"
                      )}
                    >
                      <td className="px-5 py-4 text-left">
                        <span className="font-cormorant text-sm text-[#374151] tabular-nums">
                          {inv.id}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className="font-cormorant text-sm text-[#6B7280] whitespace-nowrap">
                          {inv.date}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className="font-cormorant text-sm font-medium text-[#111827] tabular-nums">
                          {inv.amount}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <StatusDot status={inv.status} />
                      </td>
                      <td className="px-5 pr-6 sm:pr-8 py-4 text-right">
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
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center text-sm text-neutral-400">
                      No billing invoices found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {selectedInvoice && (
        <InvoicePreviewModal
          onClose={() => setSelectedInvoice(null)}
          invoice={selectedInvoice}
          title={`Invoice Preview — ${selectedInvoice.invoiceNumber}`}
          isSupplier={true}
          onDownload={() => generateInvoicePDF(selectedInvoice, { isSupplier: true })}
        />
      )}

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
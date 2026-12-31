import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, CreditCard, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { Field } from "../../ui/Field";
import Button from "../../ui/Button";
import Loading from "../../ui/Loading";
import { SettingsSection } from "./SettingsSection";
import { showErrorToast } from "../../../utils/toastError";
import {
  useCreateStripeConnectOnboardingMutation,
  useGetPaymentSettingsQuery,
  useGetStripeConnectStatusQuery,
  useUpdatePaymentSettingsMutation,
} from "../../../redux/features/settings/supplierSettingsApi";

interface PaymentFormData {
  accountName: string;
  accountNumber: string;
  bankName: string;
  sortCode: string;
  bankAddress: string;
}

export const PaymentDetails: React.FC = () => {
  const { data: response, isLoading } = useGetPaymentSettingsQuery();
  const {
    data: stripeStatusRes,
    isLoading: loadingStripe,
    isError: stripeStatusError,
    refetch: refetchStripeStatus,
  } = useGetStripeConnectStatusQuery();
  const [updatePayment, { isLoading: saving }] = useUpdatePaymentSettingsMutation();
  const [onboardStripe, { isLoading: onboardingStripe }] = useCreateStripeConnectOnboardingMutation();

  const [draft, setDraft] = useState<Partial<PaymentFormData>>({});
  const [syncedResponse, setSyncedResponse] = useState<typeof response>(undefined);

  if (response !== syncedResponse) {
    setSyncedResponse(response);
    setDraft({});
  }

  const p = response?.data;
  const form: PaymentFormData = {
    accountName: draft.accountName ?? p?.accountName ?? "",
    accountNumber: draft.accountNumber ?? p?.accountNumber ?? "",
    bankName: draft.bankName ?? p?.bankName ?? "",
    sortCode: draft.sortCode ?? p?.sortCode ?? "",
    bankAddress: draft.bankAddress ?? p?.bankAddress ?? "",
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDraft((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      await updatePayment({
        accountName: form.accountName.trim(),
        accountNumber: form.accountNumber.trim(),
        bankName: form.bankName.trim(),
        sortCode: form.sortCode.trim(),
        bankAddress: form.bankAddress.trim(),
      }).unwrap();

      toast.success("Payment details updated successfully!");
    } catch (error) {
      showErrorToast(error, "Failed to update payment details");
    }
  };

  const handleConnectStripe = async () => {
    try {
      const currentUrl = window.location.href;
      const res = await onboardStripe({
        returnUrl: currentUrl,
        refreshUrl: currentUrl,
      }).unwrap();

      const data = res?.data;
      if (data?.mode === "sandbox_simulation") {
        toast.success(data.message || `Stripe Connect linked (${data.accountId})`);
        void refetchStripeStatus();
        return;
      }
      if (data?.url) {
        window.open(data.url, "_blank", "noopener,noreferrer");
        toast.success("Stripe Connect onboarding opened in a new tab.");
        void refetchStripeStatus();
      }
    } catch (error) {
      showErrorToast(error, "Failed to initiate Stripe Connect onboarding");
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  const stripeInfo = stripeStatusRes?.data;
  const reconnectRequired = Boolean(stripeInfo?.reconnectRequired);
  const isStripeActive = Boolean(
    stripeInfo?.connected && stripeInfo?.onboarded && !reconnectRequired
  );
  const isStripePending = Boolean(
    stripeInfo?.connected && !stripeInfo?.onboarded && !reconnectRequired
  );
  const stripeButtonLabel = reconnectRequired
    ? "Reconnect Stripe Account"
    : isStripeActive
      ? "Verify / Refresh Payouts"
      : isStripePending
        ? "Continue Stripe Onboarding"
        : "Connect Stripe Account";

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-6 font-cormorant text-left"
    >
      {/* Header */}
      <SettingsSection
        title="Payment & Payout Settings"
        subtitle="Manage your UK business bank account and direct Stripe payout connection."
      />

      {/* Stripe Connect Direct Payout Banner matching Venue Credit Account Card */}
      <div className="rounded-2xl border border-[#E2EBE5] bg-[#F6F7F4] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#013220]">
              <CreditCard className="w-4 h-4" />
              Stripe Connect Payouts
            </span>
            {loadingStripe ? (
              <span className="text-xs text-[#64748B]">Checking status...</span>
            ) : stripeStatusError ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-200 px-3 py-0.5 text-xs font-bold text-red-700">
                Status unavailable
              </span>
            ) : reconnectRequired ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-3 py-0.5 text-xs font-bold text-amber-800">
                <Clock className="w-3.5 h-3.5" />
                Reconnect Required
              </span>
            ) : isStripeActive ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E8F5EE] border border-[#013220]/20 px-3 py-0.5 text-xs font-bold text-[#013220]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Connected &amp; Active
              </span>
            ) : isStripePending ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-3 py-0.5 text-xs font-bold text-amber-800">
                <Clock className="w-3.5 h-3.5" />
                Pending Verification
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 border border-gray-200 px-3 py-0.5 text-xs font-bold text-gray-600">
                Not Connected
              </span>
            )}
          </div>

          <h4 className="text-xl font-bold text-[#0A0A0A]">
            {stripeInfo?.accountId && !reconnectRequired
              ? `Account ID: ${stripeInfo.accountId} • 100% Direct Settlement`
              : "100% Direct-to-Supplier Payouts via Stripe Express"}
          </h4>

          <p className="text-xs sm:text-sm text-[#64748B]">
            {reconnectRequired
              ? "Your saved Stripe account is no longer valid. Reconnect to set up payouts again."
              : stripeStatusError
                ? "We could not load your Stripe Connect status. Try again in a moment."
                : "Card orders route 100% of funds directly to your connected UK account. 22Veg commission (3%) is invoiced separately on a monthly basis."}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
          {stripeStatusError && (
            <Button
              variant="secondary"
              onClick={() => void refetchStripeStatus()}
            >
              Retry
            </Button>
          )}
          <Button
            loading={onboardingStripe}
            onClick={handleConnectStripe}
            className="shrink-0"
          >
            <span className="inline-flex items-center gap-2">
              <span>{stripeButtonLabel}</span>
              <ExternalLink className="w-4 h-4" />
            </span>
          </Button>
        </div>
      </div>

      <div className="h-px bg-[#F4F4F4]" />

      {/* UK Bank Details Form */}
      <div className="rounded-2xl border border-[#F0F0F0] bg-white p-5 sm:p-6 shadow-xs flex flex-col gap-6">
        <div>
          <h3 className="text-lg font-bold text-[#0A0A0A]">
            UK Bank Account Details
          </h3>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Encrypted BACS/Faster Payments settlement details displayed on supplier invoices.
          </p>
        </div>

        <div className="flex w-full flex-col gap-5 lg:flex-row lg:gap-6">
          {/* Left column */}
          <div className="flex flex-1 flex-col gap-4">
            <Field
              label="Account Name"
              name="accountName"
              value={form.accountName}
              placeholder="e.g. Fresh Produce UK Ltd"
              onChange={handleChange}
            />
            <Field
              label="Bank Name"
              name="bankName"
              value={form.bankName}
              placeholder="e.g. Barclays Bank UK"
              onChange={handleChange}
            />
            <Field
              label="Bank Address"
              name="bankAddress"
              value={form.bankAddress}
              placeholder="e.g. 1 Churchill Place, London, E14 5HP"
              onChange={handleChange}
            />
          </div>

          {/* Right column */}
          <div className="flex flex-1 flex-col gap-4">
            <Field
              label="Account Number"
              name="accountNumber"
              value={form.accountNumber}
              placeholder="e.g. 12345678"
              onChange={handleChange}
            />
            <Field
              label="Sort Code"
              name="sortCode"
              value={form.sortCode}
              placeholder="e.g. 20-00-00"
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-[#F4F4F4]">
          <Button onClick={handleSubmit} loading={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default PaymentDetails;

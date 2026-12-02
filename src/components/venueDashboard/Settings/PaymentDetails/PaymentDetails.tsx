import { useState } from "react";
import { CreditCard, ShieldCheck, CheckCircle2, Clock, Sparkles } from "lucide-react";
import Button from "../../../ui/Button";
import { Field } from "../../../ui/Field";
import { TextAreaField } from "../../../ui/TextAreaField";
import Loading from "../../../ui/Loading";
import usePaymentDetails from "../../../../hooks/usePaymentDetails";
import CreditRequestModal from "./CreditRequestModal";
import { useGetVenueCreditApplicationQuery } from "../../../../redux/features/credit/creditApi";

export default function PaymentDetails() {
  const {
    loading,
    saving,
    formData,
    handleChange,
    handleSubmit,
  } = usePaymentDetails();
  const { data: creditAppRes, refetch: refetchCreditApp } = useGetVenueCreditApplicationQuery();

  const [openCreditModal, setOpenCreditModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<"card" | "credit">("card");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const latestApplication = creditAppRes?.data?.application;
  const rawStatus = latestApplication?.status || "";
  const creditStatus: "not_applied" | "pending" | "approved" | "rejected" =
    rawStatus === "Approved"
      ? "approved"
      : rawStatus === "Pending Review"
        ? "pending"
        : rawStatus === "Rejected"
          ? "rejected"
          : "not_applied";
  const displayLimit = latestApplication?.approvedLimit || latestApplication?.requestedLimit || "£5,000";
  const displayTerms = latestApplication?.approvedTerms || latestApplication?.requestedTerms || "30-Day Pay Later Terms";

  if (loading) return <Loading />;

  const onSave = async () => {
    await handleSubmit();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleCreditModalSuccess = () => {
    void refetchCreditApp();
  };

  return (
    <div className="text-left font-cormorant flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h2 className="text-[32px] font-bold text-neutral-dark tracking-tight">
            Payment Settings
          </h2>
          <p className="mt-1 text-[#64748B] text-[16px] font-normal leading-6">
            Manage your payment methods, bank information, and credit account limits.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpenCreditModal(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#013220] hover:bg-[#002214] text-white text-sm font-semibold transition shadow-sm cursor-pointer self-start"
        >
          <Sparkles size={16} />
          <span>{creditStatus === "approved" ? "Update Credit Account" : "Request Credit Account"}</span>
        </button>
      </div>

      <div className="h-px bg-zinc-100" />

      {/* Payment Method Cards */}
      <div className="flex flex-col gap-4">
        <h3 className="text-lg font-bold text-[#0A0A0A]">
          Payment Method
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Card Payments Option */}
          <div
            onClick={() => setSelectedMethod("card")}
            className={`relative flex items-start gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 bg-white ${selectedMethod === "card"
                ? "border-[#013220] ring-4 ring-[#013220]/5 shadow-sm"
                : "border-gray-200 hover:border-gray-300"
              }`}
          >
            <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedMethod === "card" ? "border-[#013220]" : "border-gray-300"
              }`}>
              {selectedMethod === "card" && <div className="w-2.5 h-2.5 rounded-full bg-[#013220]" />}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <CreditCard className={`w-5 h-5 ${selectedMethod === "card" ? "text-[#013220]" : "text-gray-500"}`} />
                <span className="font-bold text-[#171515] text-base">Card Payments</span>
                <span className="ml-auto text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Instant
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                Orders are processed securely and charged automatically through Stripe upon checkout.
              </p>
            </div>
          </div>

          {/* Credit Account Option */}
          <div
            onClick={() => setSelectedMethod("credit")}
            className={`relative flex items-start gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200 bg-white ${selectedMethod === "credit"
                ? "border-[#013220] ring-4 ring-[#013220]/5 shadow-sm"
                : "border-gray-200 hover:border-gray-300"
              }`}
          >
            <div className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedMethod === "credit" ? "border-[#013220]" : "border-gray-300"
              }`}>
              {selectedMethod === "credit" && <div className="w-2.5 h-2.5 rounded-full bg-[#013220]" />}
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className={`w-5 h-5 ${selectedMethod === "credit" ? "text-[#013220]" : "text-gray-500"}`} />
                <span className="font-bold text-[#171515] text-base">Credit Account (Pay Later)</span>
                {creditStatus === "approved" ? (
                  <span className="ml-auto text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                    <CheckCircle2 size={12} />
                    Approved
                  </span>
                ) : creditStatus === "pending" ? (
                  <span className="ml-auto text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 flex items-center gap-1">
                    <Clock size={12} />
                    Under Review
                  </span>
                ) : (
                  <span className="ml-auto text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600">
                    Not Applied
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                Enjoy 30-day payment terms with up to £5,000 credit limit across approved suppliers.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Credit Account Information Card */}
      <div className="rounded-2xl border border-[#E2EBE5] bg-[#F6F7F4] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#013220]">Credit Account Status</span>
            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                creditStatus === "approved"
                  ? "bg-[#E8F5EE] text-[#013220] border-[#013220]/20"
                  : creditStatus === "pending"
                    ? "bg-amber-50 text-amber-800 border-amber-200"
                    : creditStatus === "rejected"
                      ? "bg-red-50 text-red-700 border-red-200"
                      : "bg-gray-100 text-gray-600 border-gray-200"
              }`}
            >
              <CheckCircle2 size={12} />
              {creditStatus === "approved"
                ? "Active Credit Line"
                : creditStatus === "pending"
                  ? "Application Under Review"
                  : creditStatus === "rejected"
                    ? "Application Rejected"
                    : "Not Applied"}
            </span>
          </div>
          <h4 className="text-xl font-bold text-[#0A0A0A]">
            {displayTerms} • {displayLimit} Limit
          </h4>
          <p className="text-xs sm:text-sm text-gray-600">
            Pay all invoices via a single monthly statement per supplier.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOpenCreditModal(true)}
          className="px-4 py-2 rounded-xl border border-[#013220] text-[#013220] hover:bg-[#013220] hover:text-white transition text-xs sm:text-sm font-semibold cursor-pointer shrink-0"
        >
          View Credit Request Details
        </button>
      </div>

      {/* Bank Details Form */}
      <div className="rounded-2xl border border-[#F0F0F0] bg-white p-6 shadow-xs flex flex-col gap-6">
        <div>
          <h3 className="text-lg font-bold text-[#0A0A0A]">
            Bank Details
          </h3>
          <p className="text-xs text-[#64748B]">
            Bank account details used for billing, refunds, and direct debits.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <Field
              label="Account Name"
              name="accountName"
              value={formData.accountName}
              placeholder="Type account name"
              onChange={handleChange}
            />

            <Field
              label="Bank Name"
              name="bankName"
              value={formData.bankName}
              placeholder="Type bank name"
              onChange={handleChange}
            />

            <TextAreaField
              label="Bank Address"
              name="bankAddress"
              value={formData.bankAddress}
              placeholder="Type bank address"
              onChange={handleChange}
            />
          </div>

          <div className="space-y-4">
            <Field
              label="Account Number"
              name="accountNumber"
              value={formData.accountNumber}
              placeholder="Type account number"
              onChange={handleChange}
            />

            <Field
              label="Sort Code"
              name="sortCode"
              value={formData.sortCode}
              placeholder="00-00-00"
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          {savedSuccess ? (
            <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
              <CheckCircle2 size={16} />
              <span>Payment settings saved successfully!</span>
            </div>
          ) : <div />}

          <Button
            loading={saving}
            onClick={onSave}
          >
            Save Changes
          </Button>
        </div>
      </div>

      {/* Credit Request Modal */}
      <CreditRequestModal
        open={openCreditModal}
        onClose={() => setOpenCreditModal(false)}
        onSuccess={handleCreditModalSuccess}
      />
    </div>
  );
}

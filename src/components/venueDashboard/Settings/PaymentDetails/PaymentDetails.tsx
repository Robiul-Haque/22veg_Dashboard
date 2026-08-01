import Button from "../../../ui/Button";
import { Field } from "../../../ui/Field";
import Loading from "../../../ui/Loading";
import usePaymentDetails from "../../../../hooks/usePaymentDetails";
import { useState } from "react";
import CreditRequestModal from "./CreditRequestModal";

export default function PaymentDetails() {
  const {
    loading,
    saving,
    formData,
    handleChange,
    handleSubmit,
  } = usePaymentDetails();
  const [openCreditModal, setOpenCreditModal] = useState(false);

  if (loading) return <Loading />;

  return (
    <div className="rounded-2xl bg-white p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h2 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
            Payment Settings
          </h2>

          <p className="mt-1.5 text-[#64748B] text-[16px] font-normal leading-6 font-cormorant">
            Manage your payment method and credit account.
          </p>
        </div>

        <Button
          onClick={() => setOpenCreditModal(true)}
        >
          Credit Account Request
        </Button>

        <CreditRequestModal
          open={openCreditModal}
          onClose={() => setOpenCreditModal(false)}
        />
      </div>

      <div className="my-8 h-px bg-zinc-100" />

      {/* Form */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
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

          <Field
            label="Bank Address"
            name="bankAddress"
            value={formData.bankAddress}
            placeholder="Type bank address"
            onChange={handleChange}
          />
        </div>

        <div className="space-y-6">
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
            placeholder="Type sort code"
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 flex justify-end">
        <Button
          loading={saving}
          onClick={handleSubmit}
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
}
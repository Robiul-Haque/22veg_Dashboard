import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Field } from "../../ui/Field";
import Button from "../../ui/Button";
import Loading from "../../ui/Loading";
import { SettingsSection } from "./SettingsSection";
import { showErrorToast } from "../../../utils/toastError";
import {
  useGetPaymentSettingsQuery,
  useUpdatePaymentSettingsMutation,
} from "../../../redux/features/settings/supplierSettingsApi";

interface PaymentFormData {
  accountName: string;
  accountNumber: string;
  bankName: string;
  sortCode: string;
  bankAddress: string;
}

const INITIAL: PaymentFormData = {
  accountName: "",
  accountNumber: "",
  bankName: "",
  sortCode: "",
  bankAddress: "",
};

export const PaymentDetails: React.FC = () => {
  const { data: response, isLoading } = useGetPaymentSettingsQuery();
  const [updatePayment, { isLoading: saving }] = useUpdatePaymentSettingsMutation();

  const [form, setForm] = useState<PaymentFormData>(INITIAL);

  useEffect(() => {
    if (response?.data) {
      const p = response.data;
      setForm({
        accountName: p.accountName || "",
        accountNumber: p.accountNumber || "",
        bankName: p.bankName || "",
        sortCode: p.sortCode || "",
        bankAddress: p.bankAddress || "",
      });
    }
  }, [response]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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

  if (isLoading) {
    return <Loading />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-0"
    >
      {/* Header */}
      <SettingsSection
        title="Payment Settings"
        subtitle="Manage your payment method and credit account."
      />

      {/* Divider */}
      <div className="my-6 h-px bg-[#F4F4F4]" />

      {/* Form */}
      <div className="flex flex-col items-end gap-6">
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

        <Button onClick={handleSubmit} disabled={saving}>
          <span className="text-sm font-bold text-white">
            {saving ? "Saving..." : "Save Changes"}
          </span>
        </Button>
      </div>
    </motion.div>
  );
};

export default PaymentDetails;

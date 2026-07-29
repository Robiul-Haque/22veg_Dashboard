import { useState } from "react";
import { motion } from "framer-motion";
import { Field } from "../../ui/Field";
import Button from "../../ui/Button";
import { SettingsSection } from "./SettingsSection";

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
  const [form, setForm] = useState<PaymentFormData>(INITIAL);
  const [saving, setSaving] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    setSaving(true);
    // TODO: connect to API
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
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
              placeholder="type your company name"
              onChange={handleChange}
            />
            <Field
              label="Bank Name"
              name="bankName"
              value={form.bankName}
              placeholder="type your registration number"
              onChange={handleChange}
            />
            <Field
              label="Bank Address"
              name="bankAddress"
              value={form.bankAddress}
              placeholder="type your registration number"
              onChange={handleChange}
            />
          </div>

          {/* Right column */}
          <div className="flex flex-1 flex-col gap-4">
            <Field
              label="Account Number"
              name="accountNumber"
              value={form.accountNumber}
              placeholder="type your company number"
              onChange={handleChange}
            />
            <Field
              label="Sort Code"
              name="sortCode"
              value={form.sortCode}
              placeholder="type your registration number"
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

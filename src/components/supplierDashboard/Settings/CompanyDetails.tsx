import { useState } from "react";
import { motion } from "framer-motion";
import { Field } from "../../ui/Field";
import { TextAreaField } from "../../ui/TextAreaField";
import Button from "../../ui/Button";
import { SettingsSection } from "./SettingsSection";

interface CompanyFormData {
  companyName: string;
  tradingName: string;
  registrationNumber: string;
  yearsInBusiness: string;
  vatNumber: string;
  tradingAddress: string;
  registrationAddress: string;
}

const INITIAL: CompanyFormData = {
  companyName: "",
  tradingName: "",
  registrationNumber: "",
  yearsInBusiness: "",
  vatNumber: "GB123456789",
  tradingAddress: "YourCompany@gmail.com",
  registrationAddress: "YourCompany@gmail.com",
};

export const CompanyDetails: React.FC = () => {
  const [form, setForm] = useState<CompanyFormData>(INITIAL);
  const [saving, setSaving] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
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
        title="Company Settings"
        subtitle="Manage your company information, registration, and trading details."
      />

      {/* Divider */}
      <div className="my-6 h-px bg-[#F4F4F4]" />

      {/* Form */}
      <div className="flex flex-col items-end gap-6">
        <div className="flex w-full flex-col gap-5 lg:flex-row lg:gap-6">
          {/* Left column */}
          <div className="flex flex-1 flex-col gap-4">
            <Field
              label="Company Name"
              name="companyName"
              value={form.companyName}
              placeholder="type your company name"
              onChange={handleChange}
            />
            <Field
              label="Registration Number"
              name="registrationNumber"
              value={form.registrationNumber}
              placeholder="type your registration number"
              onChange={handleChange}
            />
            <Field
              label="VAT Number"
              name="vatNumber"
              value={form.vatNumber}
              placeholder="GB123456789"
              onChange={handleChange}
            />
            <TextAreaField
              label="Registration Address"
              name="registrationAddress"
              value={form.registrationAddress}
              placeholder="YourCompany@gmail.com"
              onChange={handleChange}
            />
          </div>

          {/* Right column */}
          <div className="flex flex-1 flex-col gap-4">
            <Field
              label="Trading Name"
              name="tradingName"
              value={form.tradingName}
              placeholder="type your trading name"
              onChange={handleChange}
            />
            <Field
              label="Years in business"
              name="yearsInBusiness"
              value={form.yearsInBusiness}
              placeholder="type your registration number (ABN/VAT/TIN)"
              onChange={handleChange}
            />
            <TextAreaField
              label="Trading Address"
              name="tradingAddress"
              value={form.tradingAddress}
              placeholder="YourCompany@gmail.com"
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

export default CompanyDetails;

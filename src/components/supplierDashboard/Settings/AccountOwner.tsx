import { useState } from "react";
import { motion } from "framer-motion";
import AvatarUpload from "../../ui/AvatarUpload";
import { Field } from "../../ui/Field";
import Button from "../../ui/Button";
import { SettingsSection } from "./SettingsSection";

interface OwnerFormData {
  fullName: string;
  email: string;
  phoneNumber: string;
  position: string;
}

const INITIAL: OwnerFormData = {
  fullName: "",
  email: "",
  phoneNumber: "",
  position: "Owner / Director",
};

export const AccountOwner: React.FC = () => {
  const [form, setForm] = useState<OwnerFormData>(INITIAL);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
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
        title="Account Owner Settings"
        subtitle="Manage your account owner details, personal contact, and role information."
      />

      {/* Divider */}
      <div className="my-6 h-px bg-[#F4F4F4]" />

      {/* Form */}
      <div className="flex flex-col items-end gap-6">
        <div className="flex w-full flex-col gap-6">
          {/* Avatar */}
          <AvatarUpload
            file={avatarFile}
            onChange={setAvatarFile}
          />

          {/* Fields grid */}
          <div className="flex w-full flex-col gap-5 lg:flex-row lg:gap-6">
            {/* Left column */}
            <div className="flex flex-1 flex-col gap-4">
              <Field
                label="Full Name"
                name="fullName"
                value={form.fullName}
                placeholder="type your company name"
                onChange={handleChange}
              />
              <Field
                label="Phone Number"
                name="phoneNumber"
                value={form.phoneNumber}
                placeholder="type your registration number"
                onChange={handleChange}
              />
            </div>

            {/* Right column */}
            <div className="flex flex-1 flex-col gap-4">
              <Field
                label="Email Address"
                name="email"
                value={form.email}
                placeholder="type your trading name"
                onChange={handleChange}
              />
              <Field
                label="Position"
                name="position"
                value={form.position}
                placeholder="Owner / Director"
                onChange={handleChange}
              />
            </div>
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

export default AccountOwner;

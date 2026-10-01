import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../../ui/Button";
import { SettingsSection } from "./SettingsSection";
import { showErrorToast } from "../../../utils/toastError";

// ─── Main Component ───────────────────────────────────────────────────────────

interface SecurityForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const inputCls =
  "w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 font-cormorant text-sm text-[#374151] placeholder:text-[#9CA3AF] outline-none focus:border-[#013220] transition-colors";

export const Security: React.FC = () => {
  const [form, setForm] = useState<SecurityForm>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [saving, setSaving] = useState(false);
  

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    
  };

  const handleSave = async () => {
    if (form.newPassword !== form.confirmPassword) {
      showErrorToast("New passwords do not match.");
      return;
    }
    if (form.newPassword.length > 0 && form.newPassword.length < 8) {
      showErrorToast("Password must be at least 8 characters.");
      return;
    }
    setSaving(true);
    // TODO: connect to API
    await new Promise((r) => setTimeout(r, 800));
    setSaving(false);
    setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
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
        title="Change Password"
        subtitle="Manage your security preferences and update your account password."
      />

      {/* Divider */}
      <div className="my-6 h-px bg-[#F4F4F4]" />

      {/* Form — full width, matching screenshot */}
      <div className="flex flex-col gap-5">
        {/* Current Password */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="currentPassword"
            className="font-cormorant text-sm font-semibold text-[#111827]"
          >
            Current Password
          </label>
          <input
            id="currentPassword"
            type="password"
            name="currentPassword"
            value={form.currentPassword}
            placeholder="type your current password"
            onChange={handleChange}
            className={inputCls}
          />
        </div>

        {/* New Password */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="newPassword"
            className="font-cormorant text-sm font-semibold text-[#111827]"
          >
            New Password
          </label>
          <input
            id="newPassword"
            type="password"
            name="newPassword"
            value={form.newPassword}
            placeholder="type your new password"
            onChange={handleChange}
            className={inputCls}
          />
        </div>

        {/* Confirm New Password */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="confirmPassword"
            className="font-cormorant text-sm font-semibold text-[#111827]"
          >
            Confirm New Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            placeholder="type your confirm new password"
            onChange={handleChange}
            className={inputCls}
          />
        </div>

        {/* Validation error */}
        {/* Single error toast used */}
      </div>

      {/* Update Password — bottom right */}
      <div className="flex justify-end pt-8">
        <Button onClick={handleSave} disabled={saving}>
          <span className="text-sm font-bold text-white">
            {saving ? "Updating..." : "Update Password"}
          </span>
        </Button>
      </div>
    </motion.div>
  );
};

export default Security;

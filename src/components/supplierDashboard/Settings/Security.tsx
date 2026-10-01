import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";
import Button from "../../ui/Button";
import { SettingsSection } from "./SettingsSection";
import { showErrorToast } from "../../../utils/toastError";
import { useChangePasswordMutation } from "../../../redux/features/auth/authApi";

interface SecurityForm {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export const Security: React.FC = () => {
  const [form, setForm] = useState<SecurityForm>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.currentPassword) {
      toast.error("Please enter your current password.");
      return;
    }
    if (!form.newPassword) {
      toast.error("Please enter your new password.");
      return;
    }
    if (form.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters.");
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }
    if (form.currentPassword === form.newPassword) {
      toast.error("New password cannot be the same as your current password.");
      return;
    }

    try {
      await changePassword({
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
        confirmPassword: form.confirmPassword,
      }).unwrap();

      toast.success("Password changed successfully!");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      showErrorToast(error, "Failed to change password");
    }
  };

  const inputCls =
    "w-full rounded-lg border border-[#E5E7EB] bg-white px-4 py-3 pr-11 font-cormorant text-sm text-[#374151] placeholder:text-[#9CA3AF] outline-none focus:border-[#013220] transition-colors";

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-0 text-left font-cormorant"
    >
      {/* Header */}
      <SettingsSection
        title="Change Password"
        subtitle="Manage your security preferences and update your account password."
      />

      {/* Divider */}
      <div className="my-6 h-px bg-[#F4F4F4]" />

      {/* Form */}
      <form onSubmit={handleSave} className="flex flex-col gap-5">
        {/* Current Password */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="currentPassword"
            className="font-cormorant text-sm font-semibold text-[#111827]"
          >
            Current Password
          </label>
          <div className="relative">
            <input
              id="currentPassword"
              type={showCurrent ? "text" : "password"}
              name="currentPassword"
              value={form.currentPassword}
              placeholder="Type your current password"
              onChange={handleChange}
              className={inputCls}
              required
            />
            <button
              type="button"
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
              tabIndex={-1}
            >
              {showCurrent ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* New Password */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="newPassword"
            className="font-cormorant text-sm font-semibold text-[#111827]"
          >
            New Password
          </label>
          <div className="relative">
            <input
              id="newPassword"
              type={showNew ? "text" : "password"}
              name="newPassword"
              value={form.newPassword}
              placeholder="Type your new password (min. 6 characters)"
              onChange={handleChange}
              className={inputCls}
              required
            />
            <button
              type="button"
              onClick={() => setShowNew(!showNew)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
              tabIndex={-1}
            >
              {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Confirm New Password */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="confirmPassword"
            className="font-cormorant text-sm font-semibold text-[#111827]"
          >
            Confirm New Password
          </label>
          <div className="relative">
            <input
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              value={form.confirmPassword}
              placeholder="Type your confirm new password"
              onChange={handleChange}
              className={inputCls}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
              tabIndex={-1}
            >
              {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        {/* Update Password — bottom right */}
        <div className="flex justify-end pt-4">
          <Button type="submit" disabled={isLoading}>
            <span className="text-sm font-bold text-white">
              {isLoading ? "Updating..." : "Update Password"}
            </span>
          </Button>
        </div>
      </form>
    </motion.div>
  );
};

export default Security;

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import AvatarUpload from "../../ui/AvatarUpload";
import { Field } from "../../ui/Field";
import Button from "../../ui/Button";
import Loading from "../../ui/Loading";
import { SettingsSection } from "./SettingsSection";
import { showErrorToast } from "../../../utils/toastError";
import {
  useGetAccountOwnerSettingsQuery,
  useUpdateAccountOwnerSettingsMutation,
} from "../../../redux/features/settings/supplierSettingsApi";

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
  const { data: response, isLoading } = useGetAccountOwnerSettingsQuery();
  const [updateOwner, { isLoading: saving }] = useUpdateAccountOwnerSettingsMutation();

  const [form, setForm] = useState<OwnerFormData>(INITIAL);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  useEffect(() => {
    if (response?.data) {
      const u = response.data;
      setForm({
        fullName: u.fullName || "",
        email: u.email || "",
        phoneNumber: u.phoneNumber || u.phone || "",
        position: u.position || "Owner / Director",
      });
    }
  }, [response]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const getFullAvatarUrl = (avatarPath?: string | null) => {
    if (!avatarPath) return null;
    if (avatarPath.startsWith("http://") || avatarPath.startsWith("https://")) return avatarPath;
    const backendBase = (
      import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api/v1"
    ).replace(/\/api\/v1\/?$/, "");
    const cleanPath = avatarPath.startsWith("/") ? avatarPath : `/${avatarPath}`;
    return `${backendBase}${cleanPath}`;
  };

  const handleSubmit = async () => {
    try {
      if (avatarFile) {
        const formData = new FormData();
        formData.append("fullName", form.fullName.trim());
        formData.append("phoneNumber", form.phoneNumber.trim());
        formData.append("phone", form.phoneNumber.trim());
        formData.append("position", form.position.trim());
        formData.append("avatar", avatarFile);

        await updateOwner(formData).unwrap();
        setAvatarFile(null);
      } else {
        await updateOwner({
          fullName: form.fullName.trim(),
          phoneNumber: form.phoneNumber.trim(),
          phone: form.phoneNumber.trim(),
          position: form.position.trim(),
        }).unwrap();
      }

      toast.success("Account owner updated successfully!");
    } catch (error) {
      showErrorToast(error, "Failed to update account owner details");
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  const existingAvatarUrl = getFullAvatarUrl(response?.data?.avatar);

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
            image={existingAvatarUrl}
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
                placeholder="e.g. John Doe"
                onChange={handleChange}
              />
              <Field
                label="Phone Number"
                name="phoneNumber"
                value={form.phoneNumber}
                placeholder="e.g. +44 7123 456789"
                onChange={handleChange}
              />
            </div>

            {/* Right column */}
            <div className="flex flex-1 flex-col gap-4">
              <Field
                label="Email Address"
                name="email"
                value={form.email}
                disabled
                placeholder="e.g. owner@example.com"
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

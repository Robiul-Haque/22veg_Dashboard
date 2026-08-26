import { useState } from "react";
import { toast } from "sonner";
import { useChangePasswordMutation } from "../redux/api/authApi";

export default function useSecurity() {
  const [formData, setFormData] = useState<{
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [changePasswordMutation, { isLoading: saving }] = useChangePasswordMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    if (!formData.currentPassword) {
      toast.error("Please enter your current password");
      return;
    }
    if (!formData.newPassword || formData.newPassword.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }
    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    try {
      setStatusMessage(null);

      const res = await changePasswordMutation({
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
        confirmPassword: formData.confirmPassword,
      }).unwrap();

      const successMsg = res.message || "Password updated successfully";
      toast.success(successMsg);
      setStatusMessage({ type: 'success', text: successMsg });
      setFormData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error: any) {
      const msg =
        error?.data?.message ||
        error?.message ||
        "Failed to update password. Please check your current password.";
      toast.error(msg);
      setStatusMessage({ type: 'error', text: msg });
    }
  };

  return {
    formData,
    loading: false,
    saving,
    statusMessage,
    handleChange,
    handleSave,
  };
}

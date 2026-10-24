import { useState } from "react";
import { toast } from "sonner";
import { showErrorToast } from "../utils/toastError";
import { useInviteTeamMemberMutation } from "../redux/features/settings/supplierSettingsApi";

export interface InviteFormData {
  fullName: string;
  email: string;
  role: string;
  permissions: string[];
}

const INITIAL_FORM: InviteFormData = {
  fullName: "",
  email: "",
  role: "",
  permissions: ["orders", "companyDetails", "documents", "favourites"],
};

export default function useInviteMember(onSuccess?: () => void) {
  const [inviteMemberMutation, { isLoading: saving }] = useInviteTeamMemberMutation();
  const [formData, setFormData] = useState<InviteFormData>(INITIAL_FORM);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePermissionChange = (permission: string) => {
    setFormData((prev) => {
      const exists = prev.permissions.includes(permission);
      return {
        ...prev,
        permissions: exists
          ? prev.permissions.filter((item) => item !== permission)
          : [...prev.permissions, permission],
      };
    });
  };

  const handleSubmit = async (): Promise<boolean> => {
    if (!formData.fullName.trim()) {
      showErrorToast("Please enter member full name");
      return false;
    }
    if (!formData.email.trim()) {
      showErrorToast("Please enter member email address");
      return false;
    }

    try {
      const permissionsMap: Record<string, boolean> = {};
      formData.permissions.forEach((perm) => {
        permissionsMap[perm] = true;
      });

      await inviteMemberMutation({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        position: formData.role || "Staff",
        permissions: permissionsMap,
      }).unwrap();

      toast.success("Invitation sent successfully!");
      setFormData(INITIAL_FORM);
      onSuccess?.();
      return true;
    } catch (error) {
      showErrorToast(error, "Failed to send invitation");
      return false;
    }
  };

  return {
    loading: false,
    saving,
    formData,
    setFormData,
    handleChange,
    handlePermissionChange,
    handleSubmit,
  };
}
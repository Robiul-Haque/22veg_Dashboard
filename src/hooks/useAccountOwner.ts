import { useState } from "react";
import { toast } from "sonner";
import { showErrorToast } from "../utils/toastError";
import {
  useGetAccountOwnerSettingsQuery,
  useUpdateAccountOwnerSettingsMutation,
} from "../redux/features/settings/supplierSettingsApi";
import type { AccountOwnerSettings } from "../types/supplierSettings";

function getFullAvatarUrl(avatarPath?: string | null) {
  if (!avatarPath) return null;
  if (avatarPath.startsWith("http://") || avatarPath.startsWith("https://")) return avatarPath;
  const backendBase = (
    import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api/v1"
  ).replace(/\/api\/v1\/?$/, "");
  const cleanPath = avatarPath.startsWith("/") ? avatarPath : `/${avatarPath}`;
  return `${backendBase}${cleanPath}`;
}

export default function useAccountOwner() {
  const { data: response, isLoading: loading, refetch: fetchAccountOwner } = useGetAccountOwnerSettingsQuery();
  const [updateOwnerMutation, { isLoading: saving }] = useUpdateAccountOwnerSettingsMutation();

  const [customValues, setCustomValues] = useState<Partial<AccountOwnerSettings>>({});
  const [prevData, setPrevData] = useState<AccountOwnerSettings | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  if (response?.data && response.data !== prevData) {
    setPrevData(response.data);
    setCustomValues({});
  }

  const u = response?.data;
  const accountOwner: AccountOwnerSettings = {
    fullName: customValues.fullName ?? u?.fullName ?? "",
    email: customValues.email ?? u?.email ?? "",
    phoneNumber: customValues.phoneNumber ?? u?.phoneNumber ?? u?.phone ?? "",
    position: customValues.position ?? u?.position ?? "Account Owner",
    avatar: getFullAvatarUrl(u?.avatar),
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCustomValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const setAccountOwner = (
    updates:
      | Partial<AccountOwnerSettings>
      | ((prev: AccountOwnerSettings) => Partial<AccountOwnerSettings>)
  ) => {
    setCustomValues((prev) => {
      const current = { ...accountOwner, ...prev };
      const nextValues =
        typeof updates === "function" ? updates(current) : updates;
      return {
        ...prev,
        ...nextValues,
      };
    });
  };

  const handleSubmit = async (): Promise<boolean> => {
    if (!accountOwner) return false;

    try {
      if (avatarFile) {
        const formData = new FormData();
        formData.append("fullName", (accountOwner.fullName || "").trim());
        formData.append("phoneNumber", (accountOwner.phoneNumber || "").trim());
        formData.append("phone", (accountOwner.phoneNumber || "").trim());
        formData.append("position", (accountOwner.position || "").trim());
        formData.append("avatar", avatarFile);

        await updateOwnerMutation(formData).unwrap();
        setAvatarFile(null);
      } else {
        await updateOwnerMutation({
          fullName: (accountOwner.fullName || "").trim(),
          phoneNumber: (accountOwner.phoneNumber || "").trim(),
          phone: (accountOwner.phoneNumber || "").trim(),
          position: (accountOwner.position || "").trim(),
        }).unwrap();
      }

      toast.success("Account owner settings updated successfully!");
      return true;
    } catch (error) {
      showErrorToast(error, "Failed to update account owner settings");
      return false;
    }
  };

  return {
    loading,
    saving,
    accountOwner,
    setAccountOwner,
    avatarFile,
    setAvatarFile,
    handleChange,
    handleSubmit,
    fetchAccountOwner,
  };
}
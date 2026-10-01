import { useState } from "react";
import { toast } from "sonner";
import { showErrorToast } from "../utils/toastError";
import {
  useGetNotificationSettingsQuery,
  useUpdateNotificationSettingsMutation,
} from "../redux/features/settings/supplierSettingsApi";
import type { NotificationSettingItem } from "../types/supplierSettings";

export default function useNotification() {
  const { data: response, isLoading: loading, refetch: fetchNotifications } = useGetNotificationSettingsQuery();
  const [updateNotificationsMutation, { isLoading: saving }] = useUpdateNotificationSettingsMutation();

  const [localOverrides, setLocalOverrides] = useState<Record<string, boolean>>({});
  const [prevData, setPrevData] = useState<NotificationSettingItem[] | null>(null);

  if (response?.data && response.data !== prevData) {
    setPrevData(response.data);
    setLocalOverrides({});
  }

  const rawNotifications = response?.data || [];
  const notifications: NotificationSettingItem[] = rawNotifications.map((item) => ({
    ...item,
    enabled: localOverrides[item.id] !== undefined ? localOverrides[item.id] : item.enabled,
  }));

  const handleToggle = (id: string | number) => {
    const stringId = String(id);
    const currentItem = notifications.find((n) => String(n.id) === stringId);
    if (!currentItem) return;

    setLocalOverrides((prev) => ({
      ...prev,
      [stringId]: !currentItem.enabled,
    }));
  };

  const handleSave = async (): Promise<boolean> => {
    try {
      const payload = notifications.map((n) => ({
        id: String(n.id),
        enabled: Boolean(n.enabled),
      }));

      await updateNotificationsMutation(payload).unwrap();
      toast.success("Notification preferences updated successfully!");
      return true;
    } catch (error) {
      showErrorToast(error, "Failed to update notification settings");
      return false;
    }
  };

  return {
    notifications,
    loading,
    saving,
    handleToggle,
    handleSave,
    fetchNotifications,
  };
}
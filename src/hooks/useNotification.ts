import { useEffect, useState } from "react";
import mockNotifications from "../data/mockNotifications";

export default function useNotification() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);

      // TODO: Replace with API call
      // const res = await api.get(...)
      // setNotifications(res.data ?? []);

      setTimeout(() => {
        setNotifications(mockNotifications ?? []);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error(error);
      setNotifications([]);
      setLoading(false);
    }
  };

  const handleToggle = (id: number) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              enabled: !item.enabled,
            }
          : item
      )
    );
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      // TODO:
      // await api.put("/notifications", notifications)

      await new Promise((resolve) => setTimeout(resolve, 800));
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  return {
    notifications,
    loading,
    saving,
    handleToggle,
    handleSave,
  };
}
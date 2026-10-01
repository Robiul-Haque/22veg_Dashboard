import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import Button from "../../ui/Button";
import Loading from "../../ui/Loading";
import { SettingsSection } from "./SettingsSection";
import { cn } from "../../../lib/cn";
import { showErrorToast } from "../../../utils/toastError";
import {
  useGetNotificationSettingsQuery,
  useUpdateNotificationSettingsMutation,
} from "../../../redux/features/settings/supplierSettingsApi";
import type { NotificationSettingItem } from "../../../types/supplierSettings";

const DEFAULT_PREFERENCES: NotificationSettingItem[] = [
  {
    id: "invoices_credit",
    title: "Invoices/Credit Notes",
    description: "Invoices and Credit Notes notifications sent to your email.",
    enabled: true,
  },
  {
    id: "new_order",
    title: "New Order Updates",
    description: "Receive instant notifications when new incoming orders are created, updated, or confirmed.",
    enabled: true,
  },
  {
    id: "delivery",
    title: "Delivery Notifications",
    description: "Status updates and alerts regarding driver dispatch and order deliveries.",
    enabled: true,
  },
  {
    id: "team_activity",
    title: "Team Member Activity",
    description: "Activity logs and permission change alerts from staff member accounts.",
    enabled: true,
  },
  {
    id: "system",
    title: "System Notifications",
    description: "Important platform maintenance notices, feature updates, and security alerts.",
    enabled: true,
  },
];

// Toggle Switch
const Toggle: React.FC<{
  checked: boolean;
  onChange: () => void;
  ariaLabel?: string;
}> = ({ checked, onChange, ariaLabel }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    onClick={onChange}
    className={cn(
      "relative inline-flex h-6.5 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#013220]",
      checked ? "bg-[#013220]" : "bg-[#D1D5DB]"
    )}
  >
    <motion.span
      layout
      transition={{ type: "spring", stiffness: 700, damping: 30 }}
      className={cn(
        "inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200",
        checked ? "translate-x-5" : "translate-x-0.5"
      )}
    />
  </button>
);

// Notification Row
const NotifRow: React.FC<{
  item: NotificationSettingItem;
  isLast: boolean;
  onToggle: (id: string) => void;
}> = ({ item, isLast, onToggle }) => (
  <div
    className={cn(
      "flex items-center justify-between gap-6 py-5",
      !isLast && "border-b border-[#F4F4F4]"
    )}
  >
    {/* Text */}
    <div className="flex-1 min-w-0">
      <p className="font-cormorant text-[16px] font-semibold text-[#111827]">
        {item.title}
      </p>
      <p className="mt-0.5 font-cormorant text-sm text-[#6B7280]">
        {item.description}
      </p>
    </div>

    {/* Toggle button */}
    <div className="shrink-0">
      <Toggle
        checked={item.enabled}
        onChange={() => onToggle(item.id)}
        ariaLabel={item.title}
      />
    </div>
  </div>
);

export const Notifications: React.FC = () => {
  const { data: response, isLoading } = useGetNotificationSettingsQuery();
  const [updateNotifications, { isLoading: saving }] = useUpdateNotificationSettingsMutation();

  const [items, setItems] = useState<NotificationSettingItem[]>(DEFAULT_PREFERENCES);

  useEffect(() => {
    if (response?.data && Array.isArray(response.data) && response.data.length > 0) {
      setItems(response.data);
    }
  }, [response]);

  const handleToggle = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  const handleSave = async () => {
    try {
      await updateNotifications(
        items.map((item) => ({
          id: item.id,
          enabled: Boolean(item.enabled),
        }))
      ).unwrap();

      toast.success("Notification preferences updated successfully!");
    } catch (error) {
      showErrorToast(error, "Failed to update notification settings");
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col gap-0 text-left font-cormorant"
    >
      {/* Header */}
      <SettingsSection
        title="Manage Notifications"
        subtitle="Manage how and when you receive updates about orders, deliveries, payments, and account activity."
      />

      {/* Divider */}
      <div className="my-6 h-px bg-[#F4F4F4]" />

      {/* Notification list */}
      <div className="flex flex-col">
        {items.map((item, i) => (
          <NotifRow
            key={item.id}
            item={item}
            isLast={i === items.length - 1}
            onToggle={handleToggle}
          />
        ))}
      </div>

      {/* Save Changes */}
      <div className="flex justify-end pt-8">
        <Button onClick={handleSave} disabled={saving}>
          <span className="text-sm font-bold text-white">
            {saving ? "Saving..." : "Save Changes"}
          </span>
        </Button>
      </div>
    </motion.div>
  );
};

export default Notifications;
import { useState } from "react";
import { motion } from "framer-motion";
import Button from "../../ui/Button";
import { SettingsSection } from "./SettingsSection";
import { cn } from "../../../lib/cn";

// ─── Types ────────────────────────────────────────────────────────────────────

interface NotificationItem {
  id: string;
  title: string;
  description: string;
  enabled: boolean;
}

// ─── Mock data — matches screenshot exactly ───────────────────────────────────

const INITIAL: NotificationItem[] = [
  {
    id: "invoices_credit",
    title: "Invoices/Credit Notes",
    description: "Invoice/Credit Notes sent to your email.",
    enabled: true,
  },
  {
    id: "new_order",
    title: "New Order Updates",
    description: "Receive notifications when new orders are created, updated, or completed.",
    enabled: true,
  },
  {
    id: "price_updates",
    title: "Price Updates",
    description: "Receive notifications when new prices are updated.",
    enabled: true,
  },
  {
    id: "delivery",
    title: "Delivery Notifications",
    description: "Stay informed about delivery schedules, delays, and order arrivals.",
    enabled: true,
  },
  {
    id: "team_activity",
    title: "Team Member Activity",
    description: "Stay updated on actions performed by team members within your venue account.",
    enabled: true,
  },
  {
    id: "system",
    title: "System Notifications",
    description: "Receive important platform updates, maintenance notices, and security alerts.",
    enabled: true,
  },
];

// ─── Toggle Switch ────────────────────────────────────────────────────────────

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
      "relative inline-flex h-[26px] w-[48px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#013220]",
      checked ? "bg-[#013220]" : "bg-[#D1D5DB]"
    )}
  >
    <motion.span
      layout
      transition={{ type: "spring", stiffness: 700, damping: 30 }}
      className={cn(
        "inline-block h-[20px] w-[20px] rounded-full bg-white shadow-sm transition-transform duration-200",
        checked ? "translate-x-[22px]" : "translate-x-[1px]"
      )}
    />
  </button>
);

// ─── Notification Row ─────────────────────────────────────────────────────────

const NotifRow: React.FC<{
  item: NotificationItem;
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

    {/* Single toggle */}
    <div className="shrink-0">
      <Toggle
        checked={item.enabled}
        onChange={() => onToggle(item.id)}
        ariaLabel={item.title}
      />
    </div>
  </div>
);

// ─── Main Component ───────────────────────────────────────────────────────────

export const Notifications: React.FC = () => {
  const [items, setItems] = useState<NotificationItem[]>(INITIAL);
  const [saving, setSaving] = useState(false);

  const handleToggle = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  const handleSave = async () => {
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
        title="Mange Notification"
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

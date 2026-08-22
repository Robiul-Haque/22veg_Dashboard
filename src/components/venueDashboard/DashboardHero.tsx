import React, { memo } from "react";
import { motion } from "framer-motion";
import { Bell, AlertCircle } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { StatCard } from "./StatCard";

export interface StatItem {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  trendValue?: string;
  trendText: string;
}

export interface DashboardHeroProps {
  title?: string;
  subtitle?: string;
  actionButton?: {
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
  };
  stats?: StatItem[] | null;
  onNotification?: () => void;
  hasNotification?: boolean;
  error?: string | null;
}

const FALLBACK_STATS_EMPTY = "No statistics available at the moment.";

export const DashboardHero: React.FC<DashboardHeroProps> = memo(({ title = "", subtitle = "", actionButton, stats = [], onNotification, hasNotification = true, error = null }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNotification = onNotification || (() => {
    const isSupplier = location.pathname.includes('/supplier');
    navigate(isSupplier ? '/dashboard/supplier/settings/help' : '/dashboard/venue/settings/help');
  });

  if (error) {
    return (
      <section className="rounded-3xl bg-white p-6 sm:p-6">
        <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
          <AlertCircle className="h-8 w-8 text-red-400" />
          <p className="text-base text-red-500 font-medium">{error}</p>
        </div>
      </section>
    );
  }
  const safeStats: StatItem[] = stats ?? [];
  const hasNoStats = safeStats.length === 0;

  return (
    <section className="rounded-3xl bg-white p-6 sm:p-7 border border-[#F4F4F4] shadow-xs flex flex-col gap-6 text-left relative font-cormorant">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
        {/* Title & Subtitle */}
        <div className="text-left pr-10 sm:pr-0 min-w-0">
          {title && (
            <h1 className="text-[28px] sm:text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-[#64748B] text-[15px] sm:text-[16px] font-normal leading-6 font-cormorant mt-1.5">
              {subtitle}
            </p>
          )}
        </div>

        {/* ── Actions ── */}
        <div className="flex items-center gap-3 self-start sm:self-auto shrink-0">
          {/* Primary action button */}
          {actionButton && (
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 450, damping: 18 }}
              onClick={actionButton.onClick}
              className="bg-[#013220] hover:bg-[#002214] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xs flex items-center gap-2 transition-colors duration-200 cursor-pointer"
            >
              {actionButton.icon}
              <span className="text-white font-semibold">{actionButton.label}</span>
            </motion.button>
          )}

          {/* Notification bell */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 600, damping: 15 }}
            onClick={handleNotification}
            className="absolute top-6 right-6 sm:relative sm:top-auto sm:right-auto w-10.5 h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-[#013220] hover:border-[#013220]/30 transition shadow-xs cursor-pointer shrink-0"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-[#013220]" />
            {hasNotification && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
            )}
          </motion.button>
        </div>
      </div>

      {/* ── Stats Section ───────────────────────────────────────────────────── */}
      {hasNoStats ? (
        <p className="text-[#64748B] text-sm font-cormorant text-center py-4">
          {FALLBACK_STATS_EMPTY}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {safeStats.map((stat) => (
            <StatCard
              key={stat.title}
              icon={stat.icon}
              title={stat.title}
              value={stat.value}
              trendValue={stat.trendValue}
              trendText={stat.trendText}
            />
          ))}
        </div>
      )}
    </section>
  );
});

DashboardHero.displayName = "DashboardHero";

export default DashboardHero;

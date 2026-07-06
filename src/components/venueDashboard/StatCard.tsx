import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  trendValue?: string;
  trendText: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  icon,
  title,
  value,
  trendValue,
  trendText,
}) => {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-white border border-border-light rounded-3xl p-6 shadow-sm flex flex-col justify-between min-h-[145px]"
    >
      <div className="flex items-start gap-4">
        {/* Icon Container */}
        <div className="w-12 h-12 rounded-xl bg-light-green-bg flex items-center justify-center text-primary-green shrink-0">
          {icon}
        </div>

        {/* Text Area */}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-[#6B7280] tracking-wide uppercase">
            {title}
          </span>
          <span className="text-2xl font-bold text-neutral-dark font-sans tracking-tight">
            {value}
          </span>
        </div>
      </div>

      {/* Trend Footer */}
      <div className="mt-4 flex items-center gap-1.5 text-xs text-[#6B7280]">
        {trendValue && (
          <span className="font-semibold text-primary-green flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" />
            {trendValue}
          </span>
        )}
        <span>{trendText}</span>
      </div>
    </motion.div>
  );
};

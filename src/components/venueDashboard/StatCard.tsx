import { memo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

interface StatCardProps {
  icon: React.ReactNode;
  title: string;
  value: string | number;
  trendValue?: string;
  trendText: string;
}

export const StatCard: React.FC<StatCardProps> = memo(({ icon, title, value, trendValue, trendText }) => {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-white border border-[#F4F4F4] rounded-xl p-6 shadow-sm flex flex-col justify-between min-h-36.25"
    >
      <div className="flex items-start gap-4">
        {/* Icon Container */}
        <div className="w-12 h-12 rounded-xl bg-[#F6F7F4] flex items-center justify-center text-forest-green shrink-0">
          {icon}
        </div>

        {/* Text Area */}
        <div className="flex flex-col gap-1">
          <span className="text-[14px] font-normal leading-[22.96px] text-[#515151] font-cormorant">
            {title}
          </span>
          <span className="text-[24px] font-medium leading-9 text-[#171515] font-cormorant">
            {value}
          </span>
        </div>
      </div>

      {/* Trend Footer */}
      <div className="mt-4 flex items-center gap-1.5 text-[14px] font-normal leading-5 text-[#64748B] font-cormorant">
        {trendValue && (
          <span className="font-medium text-forest-green flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" />
            {trendValue}
          </span>
        )}
        <span>{trendText}</span>
      </div>
    </motion.div>
  );
});

StatCard.displayName = "StatCard";
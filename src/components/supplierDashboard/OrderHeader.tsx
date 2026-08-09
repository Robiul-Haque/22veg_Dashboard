import React, { memo } from 'react';
import { Bell, Star } from 'lucide-react';
import { motion } from 'framer-motion';

interface OrderHeaderProps {
  title?: string;
  subtitle?: string;
  totalReviews?: number | string;
  rating?: number | string;
}

export const OrderHeader: React.FC<OrderHeaderProps> = memo(({ title = 'Orders', subtitle = 'Manage orders from your clients', totalReviews, rating }) => {
  return (
    <section className="flex flex-row sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-white p-6 sm:p-7 border border-[#F4F4F4] shadow-xs font-cormorant text-left">
      <div>
        <h1 className="font-cormorant text-[28px] sm:text-[32px] md:text-[36px] font-medium leading-tight text-[#0A0A0A]">
          {title}
        </h1>
        <p className="mt-1 font-cormorant text-base text-[#64748B]">
          {subtitle}
        </p>
      </div>

      {/* Action Cluster (Rating badge + Total Reviews badge + Notification Bell) */}
      <div className="flex items-center gap-3 sm:gap-5 shrink-0 self-start sm:self-auto flex-wrap">
        {rating !== undefined && (
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFFBEB] border border-[#FCD34D] text-[#D97706] font-cormorant select-none">
            <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-[#E6A817] text-[#E6A817] shrink-0" />
            <span className="font-bold text-lg sm:text-xl tabular-nums text-[#D97706]">{rating}</span>
            <span className="text-xs text-[#B45309] font-semibold font-sans">/ 10</span>
          </div>
        )}

        {totalReviews !== undefined && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#013220]/5 border border-[#013220]/10 font-cormorant select-none">
            <span className="text-[#013220] font-bold text-sm sm:text-base whitespace-nowrap">Total Reviews:</span>
            <span className="font-bold text-[#013220] text-xl sm:text-2xl tabular-nums">
              {totalReviews}
            </span>
          </div>
        )}

        {/* Notification Bell Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 600, damping: 15 }}
          className="relative w-10.5 h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-forest-green hover:border-forest-green/30 transition shadow-xs cursor-pointer shrink-0"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5 text-[#013220]" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </motion.button>
      </div>
    </section>
  );
});

OrderHeader.displayName = 'OrderHeader';

export default OrderHeader;
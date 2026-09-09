import React, { memo } from 'react';
import { Bell, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';

interface OrderHeaderProps {
  title?: string;
  subtitle?: string;
  totalReviews?: number | string;
  rating?: number | string;
  onNotification?: () => void;
  actions?: React.ReactNode;
}

export const OrderHeader: React.FC<OrderHeaderProps> = memo(({ title = 'Orders', subtitle = 'Manage orders from your clients', totalReviews, rating, onNotification, actions }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNotification = onNotification || (() => {
    const isVenue = location.pathname.includes('/venue');
    navigate(isVenue ? '/dashboard/venue/settings/help' : '/dashboard/supplier/settings/help');
  });

  return (
    <section className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 rounded-3xl bg-white p-5 sm:p-7 border border-[#F4F4F4] shadow-xs font-cormorant text-left">
      <div className="flex-1 min-w-0 pr-10 sm:pr-0">
        <h1 className="font-cormorant text-[24px] sm:text-[32px] md:text-[36px] font-medium leading-tight text-[#0A0A0A]">
          {title}
        </h1>
        <p className="mt-1 font-cormorant text-sm sm:text-base text-[#334155] font-medium leading-snug">
          {subtitle}
        </p>
      </div>

      {/* Action Cluster (Actions + Rating badge + Total Reviews badge + Notification Bell) */}
      <div className="flex items-center justify-between sm:justify-end gap-2.5 sm:gap-4 shrink-0 w-full sm:w-auto flex-wrap">
        {actions}

        {(rating !== undefined || totalReviews !== undefined) && (
          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
            {rating !== undefined && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-[#FFFBEB] border border-[#FCD34D] text-[#D97706] font-cormorant select-none">
                <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#E6A817] text-[#E6A817] shrink-0" />
                <span className="font-bold text-base sm:text-xl tabular-nums text-[#D97706]">{rating}</span>
                <span className="text-[10px] sm:text-xs text-[#B45309] font-semibold font-sans">/ 10</span>
              </div>
            )}

            {totalReviews !== undefined && (
              <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-[#013220]/5 border border-[#013220]/10 font-cormorant select-none">
                <span className="text-[#013220] font-bold text-xs sm:text-base whitespace-nowrap">Total Reviews:</span>
                <span className="font-bold text-[#013220] text-base sm:text-2xl tabular-nums">
                  {totalReviews}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Notification Bell Button (Absolute top-right on Mobile, Inline on Desktop) */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 600, damping: 15 }}
          onClick={handleNotification}
          className="absolute top-5 right-5 sm:relative sm:top-auto sm:right-auto w-9 h-9 sm:w-10.5 sm:h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-forest-green hover:border-forest-green/30 transition shadow-xs cursor-pointer shrink-0"
          aria-label="Notifications"
        >
          <Bell className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#013220]" />
          <span className="absolute top-2 sm:top-2.5 right-2 sm:right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </motion.button>
      </div>
    </section>
  );
});

OrderHeader.displayName = 'OrderHeader';

export default OrderHeader;
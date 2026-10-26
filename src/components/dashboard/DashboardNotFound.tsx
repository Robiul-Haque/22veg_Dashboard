import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, LayoutDashboard, SearchX, Leaf } from 'lucide-react';

interface DashboardNotFoundProps {
  role?: 'VENUE' | 'SUPPLIER';
}

/**
 * DashboardNotFound Component
 * 
 * Rendered inside Venue or Supplier Dashboard layouts when a user accesses
 * an invalid nested sub-route (e.g., /dashboard/venue/unknown-route).
 * 
 * Keeps the sidebar, topbar, and dashboard navigation intact while providing
 * clear feedback and quick navigation back to the primary dashboard view.
 */
export const DashboardNotFound: React.FC<DashboardNotFoundProps> = ({ role }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isSupplier = role === 'SUPPLIER' || location.pathname.includes('/supplier');
  const roleTitle = isSupplier ? 'Supplier' : 'Venue';
  const defaultDashboardPath = isSupplier ? '/dashboard/supplier/orders' : '/dashboard/venue/overview';

  return (
    <div className="w-full py-8 px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl bg-white rounded-3xl p-8 sm:p-14 border border-[#F4F4F4] shadow-[0_8px_30px_rgba(0,0,0,0.03)] flex flex-col items-center text-center gap-6"
      >
        {/* Animated Badge Icon */}
        <div className="relative">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#FAF9F5] border-2 border-dashed border-[#245016]/30 flex items-center justify-center text-[#013220]">
            <SearchX className="w-10 h-10 sm:w-12 sm:h-12 stroke-[1.6]" />
          </div>
          <span className="absolute -top-1 -right-1 text-emerald-600 bg-white rounded-full p-1 shadow-xs border border-emerald-100">
            <Leaf className="w-5 h-5 fill-emerald-100" />
          </span>
        </div>

        {/* 404 Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF9F5] border border-stone-200">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-[#013220] font-['Plus_Jakarta_Sans'] text-xs font-semibold uppercase tracking-wider">
            {roleTitle} Portal • 404
          </span>
        </div>

        {/* Heading & Description */}
        <div className="flex flex-col gap-2.5 max-w-md">
          <h2 className="text-[#013220] text-2xl sm:text-3xl font-bold font-['Cormorant_Garamond'] leading-snug">
            Dashboard Page Not Found
          </h2>
          <p className="text-neutral-500 text-sm sm:text-base font-['Plus_Jakarta_Sans'] leading-relaxed">
            The section you are trying to access in your {roleTitle.toLowerCase()} dashboard doesn't exist, was renamed, or you might have mistyped the URL.
          </p>
        </div>

        {/* Navigation Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto pt-2">
          {/* Primary CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(defaultDashboardPath)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#013220] hover:bg-[#002214] text-white text-sm font-semibold font-['Plus_Jakarta_Sans'] shadow-md shadow-[#013220]/15 transition-all cursor-pointer"
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Back to {isSupplier ? 'Orders' : 'Overview'}</span>
          </motion.button>

          {/* Secondary CTA */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-stone-300 hover:border-[#013220] text-[#013220] text-sm font-semibold font-['Plus_Jakarta_Sans'] transition-all cursor-pointer bg-stone-50/50"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous Page</span>
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardNotFound;

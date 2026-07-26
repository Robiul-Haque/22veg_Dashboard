import React from 'react';
import { Settings, Bell } from 'lucide-react';
import { motion } from 'framer-motion';

export const SettingsPage: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-6 flex flex-col gap-6 font-cormorant border border-[#F4F4F4] shadow-xs text-left">
      {/* Top Header Row */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-cormorant text-[28px] sm:text-[32px] md:text-[36px] font-medium leading-tight text-[#0A0A0A]">
            Settings
          </h1>
          <p className="mt-1 font-cormorant text-base text-[#64748B]">
            Configure supplier account details, delivery windows, and notification preferences
          </p>
        </div>

        {/* Notification Bell */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 600, damping: 15 }}
          className="relative w-10.5 h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-neutral-dark hover:border-gray-300 transition shadow-xs cursor-pointer shrink-0"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5 text-[#334155]" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </motion.button>
      </div>

      {/* Content Area */}
      <div className="flex flex-col items-center justify-center p-12 text-center bg-gray-50/50 rounded-3xl border border-dashed border-gray-200 min-h-90">
        <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 mb-4">
          <Settings className="w-7 h-7" />
        </div>
        <h3 className="font-cormorant text-2xl font-medium text-gray-800">Account & Profile Settings</h3>
        <p className="font-cormorant text-base text-gray-500 mt-1 max-w-md">
          Manage your business profile, operating hours, delivery parameters, and payment preferences.
        </p>
      </div>
    </div>
  );
};

export default SettingsPage;
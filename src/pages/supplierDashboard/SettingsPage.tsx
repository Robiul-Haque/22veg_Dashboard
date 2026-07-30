import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import SettingsSidebar from "../../components/venueDashboard/Settings/SettingsSidebar";
import { OrderHeader } from "../../components/supplierDashboard/OrderHeader";

export const SettingsPage: React.FC = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col gap-5 font-cormorant">
      {/* Page Header — matches screenshot: "Account Settings" title + bell */}
      <OrderHeader
        title="Account Settings"
        subtitle="Manage your account preferences, security, and notifications."
      />

      {/* Body: Settings Sidebar + animated content panel */}
      <div className="flex gap-5 items-start">
        {/* Settings sub-nav — hidden on mobile, visible lg+ */}
        <div className="hidden lg:block shrink-0">
          <SettingsSidebar />
        </div>

        {/* Animated content pane */}
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="flex-1 min-w-0 bg-white rounded-[24px] border border-[#F4F4F4] p-6 sm:p-7 shadow-xs"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SettingsPage;

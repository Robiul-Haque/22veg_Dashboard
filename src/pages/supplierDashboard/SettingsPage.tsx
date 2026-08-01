import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import SettingsSidebar from "../../components/venueDashboard/Settings/SettingsSidebar";
import { OrderHeader } from "../../components/supplierDashboard/OrderHeader";

export const SettingsPage: React.FC = () => {
  const location = useLocation();

  return (
    <div className="flex flex-col gap-5 font-cormorant">
      {/* Page Header */}
      <OrderHeader
        title="Account Settings"
        subtitle="Manage your account preferences, security, and notifications."
      />

      {/* Body: Settings Sidebar + content panel */}
      <div className="flex gap-5 items-start">
        {/* Settings sub-nav — hidden on mobile, visible lg+ */}
        <div className="hidden lg:block shrink-0">
          <SettingsSidebar />
        </div>

        {/* Content pane — Outlet always mounted, child animates itself */}
        <div className="flex-1 min-w-0 bg-white rounded-[24px] border border-[#F4F4F4] p-6 sm:p-7 shadow-xs">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
          >
            <Outlet />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

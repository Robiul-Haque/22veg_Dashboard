import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react";
import { useLocation } from "react-router-dom";

import Sidebar from "./Sidebar";
import SettingsSidebar from "../venueDashboard/Settings/SettingsSidebar";

interface DashboardLayoutProps {
  role: "venue" | "supplier";
  title: string;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  role,
  title,
  activeTab,
  setActiveTab,
  children,
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const location = useLocation();
  const isSettingsPage = location.pathname.includes("/settings");

  return (
    <div className="min-h-screen bg-bg-light p-6 md:p-6 lg:p-6 flex gap-6 flex-col lg:flex-row font-sans">
      <Helmet>
        <title>{title}</title>
      </Helmet>

      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between bg-white px-5 py-4 rounded-[16px] border border-[#F4F4F4] w-full z-30 shrink-0">
        <img
          src="/Icon/Logo.png"
          alt="Logo"
          className="w-28 h-auto object-contain"
        />

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.94 }}
          transition={{
            type: "spring",
            stiffness: 600,
            damping: 15,
          }}
          onClick={() => setIsMobileOpen(true)}
          className="p-2.5 rounded-xl bg-white border border-[#F4F4F4] text-neutral-dark flex items-center justify-center"
        >
          <Menu className="w-5 h-5" />
        </motion.button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                type: "spring",
                bounce: 0,
                duration: 0.3,
              }}
              className="fixed top-6 left-6 bottom-6 z-50 lg:hidden"
            >
              {isSettingsPage ? (
                <SettingsSidebar />
              ) : (
                <Sidebar
                  role={role}
                  onClose={() => setIsMobileOpen(false)}
                />
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar */}
      <div className="hidden lg:block lg:sticky lg:top-8 self-start shrink-0 z-20">
        <Sidebar role={role} />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col gap-6 min-w-0">
        {children}
      </main>
    </div>
  );
};
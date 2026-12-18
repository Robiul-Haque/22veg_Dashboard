import { useState, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import { Menu } from "lucide-react";

import Sidebar from "./Sidebar";
import ErrorBoundary from "../ui/ErrorBoundary";
import { useRealtimeSync } from "../../hooks/useRealtimeSync";

interface DashboardLayoutProps {
  role: "venue" | "supplier";
  title: string;
  children: React.ReactNode;
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  role,
  title,
  children,
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  useRealtimeSync();

  const handleCloseMobile = useCallback(() => {
    setIsMobileOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-bg-light p-6 md:p-6 lg:p-6 flex gap-6 flex-col lg:flex-row font-cormorant">
      <Helmet>
        <title>{title}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      {/* Mobile Header */}
      <div className="lg:hidden flex items-center justify-between bg-white px-5 py-4 rounded-2xl border border-[#F4F4F4] w-full z-30 shrink-0">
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
              onClick={handleCloseMobile}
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
              <Sidebar
                role={role}
                onClose={handleCloseMobile}
              />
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
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </main>
    </div>
  );
};
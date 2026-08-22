import { memo } from "react";
import { Bell, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";

interface Props {
  userName?: string;
  onNotification?: () => void;
}

const ORDERS_ROUTE = "/dashboard/venue/orders";
const CREATE_ORDER_ROUTE = "/dashboard/venue/create-order";

const ROUTE_HEADERS: Record<string, { title: string; description: string }> = {
  [CREATE_ORDER_ROUTE]: {
    title: "Create Order",
    description: "Choose how you want to start your order.",
  },
  "/dashboard/venue/statements": {
    title: "Statements",
    description: "View monthly account summaries, invoices, credit notes, and transaction history.",
  },
  "/dashboard/supplier/statements": {
    title: "Statements",
    description: "View monthly account summaries, invoices, credit notes, and transaction history.",
  },
  "/dashboard/venue/invoices": {
    title: "22 Veg Invoices",
    description: "Access all subscription invoices, commission charges in one place.",
  },
  "/dashboard/supplier/invoices": {
    title: "22 Veg Invoices",
    description: "Access all subscription invoices, commission charges in one place.",
  },
  "/dashboard/venue/favourites": {
    title: "Favourites",
    description: "Choose your favourite items.",
  },
};

const SETTINGS_PREFIX = "/dashboard/venue/settings";

const SETTINGS_HEADER = {
  title: "Account Settings",
  description: "Manage your account preferences, security, and notifications.",
};

const WelcomeHeader = memo(({ userName = "Sarah", onNotification }: Props) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleNotification = onNotification || (() => {
    const isSupplier = pathname.includes("/supplier");
    navigate(isSupplier ? "/dashboard/supplier/settings/help" : "/dashboard/venue/settings/help");
  });

  // Resolve route-aware copy (settings prefix covers all settings sub-routes)
  const header = ROUTE_HEADERS[pathname] ?? (pathname.startsWith(SETTINGS_PREFIX) ? SETTINGS_HEADER : null);

  const title = header?.title ?? `Welcome back, ${userName}!`;
  const description = header?.description ?? "Here is your activity up to date.";

  // "Create New Order" CTA is only shown on the orders page
  const showCreateOrder = pathname === ORDERS_ROUTE;

  return (
    <section className="relative rounded-3xl bg-white p-5 sm:p-7 border border-[#F4F4F4] shadow-xs flex flex-col gap-6 text-left font-cormorant">
      {/* ── Header Row ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Title & Description */}
        <div className="text-left pr-12 sm:pr-0">
          <h1 className="font-cormorant text-[24px] sm:text-[32px] md:text-[36px] font-medium leading-tight text-[#0A0A0A]">
            {title}
          </h1>
          <p className="mt-1 font-cormorant text-sm sm:text-base text-[#334155] font-medium leading-snug">
            {description}
          </p>
        </div>

        {/* ── Actions (Create Order CTA + Bell Icon) ── */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {showCreateOrder && (
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 450, damping: 18 }}
              onClick={() => navigate(CREATE_ORDER_ROUTE)}
              className="bg-[#013220] hover:bg-[#002214] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xs flex items-center justify-center gap-2 transition-colors duration-200 cursor-pointer w-full sm:w-auto"
            >
              <Plus className="w-4.5 h-4.5" />
              <span className="text-white font-semibold">Create New Order</span>
            </motion.button>
          )}

          {/* Bell Icon (Absolute top-right on Mobile, Inline on Desktop) */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 600, damping: 15 }}
            onClick={handleNotification}
            className="absolute top-5 right-5 sm:relative sm:top-auto sm:right-auto w-9 h-9 sm:w-10.5 sm:h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-[#013220] hover:border-[#013220]/30 transition shadow-xs cursor-pointer shrink-0"
            aria-label="Notifications"
          >
            <Bell className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#013220]" />
            <span className="absolute top-2 sm:top-2.5 right-2 sm:right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
          </motion.button>
        </div>
      </div>
    </section>
  );
});

WelcomeHeader.displayName = "WelcomeHeader";

export default WelcomeHeader;
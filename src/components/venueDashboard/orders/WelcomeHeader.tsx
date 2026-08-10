import { memo } from "react";
import { Bell, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";

interface Props {
  userName?: string;
  onNotification?: () => void;
}

// ─── Route config ─────────────────────────────────────────────────────────────
// The shared header renders route-aware copy so the title & description switch
// immediately when the route changes. Unlisted routes fall back to the default
// welcome copy below.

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
    description: "Access all subscription invoices and commission charges in one place.",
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

  // Resolve route-aware copy (settings prefix covers all settings sub-routes)
  const header = ROUTE_HEADERS[pathname] ?? (pathname.startsWith(SETTINGS_PREFIX) ? SETTINGS_HEADER : null);

  const title = header?.title ?? `Welcome back, ${userName}!`;
  const description = header?.description ?? "Here is your activity up to date.";

  // "Create New Order" CTA is only shown on the orders page
  const showCreateOrder = pathname === ORDERS_ROUTE;

  return (
    <section className="rounded-3xl bg-white p-6 sm:p-7 border border-[#F4F4F4] shadow-xs flex flex-col gap-6 text-left relative font-cormorant">
      {/* ── Header Row ── */}
      <div className="flex flex-row md:flex-row md:items-center justify-between gap-4">
        {/* Title & Description */}
        <div className="text-left pr-12 md:pr-0">
          <h1 className="text-[28px] sm:text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
            {title}
          </h1>
          <p className="text-[#64748B] text-[15px] sm:text-[16px] font-normal leading-6 font-cormorant mt-1.5">
            {description}
          </p>
        </div>

        {/* ── Actions (Create Order CTA + Bell Icon) ── */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          {showCreateOrder && (
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 600, damping: 15 }}
              onClick={() => navigate(CREATE_ORDER_ROUTE)}
              className="bg-[#013220] hover:bg-[#002214] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xs flex items-center gap-2 transition cursor-pointer"
            >
              <Plus className="w-4.5 h-4.5" />
              <span>Create New Order</span>
            </motion.button>
          )}

          {/* Bell Icon (Absolute top-right on Mobile, Inline on Desktop) */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 600, damping: 15 }}
            onClick={onNotification}
            className="absolute top-6 right-6 md:relative md:top-auto md:right-auto w-10.5 h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-[#013220] hover:border-[#013220]/30 transition shadow-xs cursor-pointer shrink-0"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5 text-[#013220]" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
          </motion.button>
        </div>
      </div>
    </section>
  );
});

WelcomeHeader.displayName = "WelcomeHeader";

export default WelcomeHeader;
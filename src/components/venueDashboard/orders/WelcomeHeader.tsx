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

const WelcomeHeader = ({ userName = "Sarah", onNotification }: Props) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // Resolve route-aware copy (settings prefix covers all settings sub-routes)
  const header = ROUTE_HEADERS[pathname] ?? (pathname.startsWith(SETTINGS_PREFIX) ? SETTINGS_HEADER : null);

  const title = header?.title ?? `Welcome back, ${userName}!`;
  const description = header?.description ?? "Here is your activity up to date.";

  // "Create New Order" CTA is only shown on the orders page
  const showCreateOrder = pathname === ORDERS_ROUTE;

  return (
    <section className="rounded-3xl bg-white p-6 sm:p-6 flex flex-col gap-6 text-left">
      {/* ── Header Row ── */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="text-left">
          <h1 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
            {title}
          </h1>
          <p className="text-[#64748B] text-[16px] font-normal leading-6 font-cormorant mt-1.5">
            {description}
          </p>
        </div>

        {/* ── Actions ── */}
        <div className="flex items-center gap-3 self-end md:self-auto">
          {showCreateOrder && (
            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 600, damping: 15 }}
              onClick={() => navigate(CREATE_ORDER_ROUTE)}
              className="bg-forest-green hover:bg-forest-green-hover text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm flex items-center gap-2 transition cursor-pointer"
            >
              <Plus className="w-4.5 h-4.5" />
              <span>Create New Order</span>
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 600, damping: 15 }}
            onClick={onNotification}
            className="relative w-10.5 h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-neutral-dark hover:border-gray-300 transition shadow-sm cursor-pointer"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default WelcomeHeader;
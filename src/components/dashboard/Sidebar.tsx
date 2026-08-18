import { memo } from "react";
import { LayoutDashboard, ShoppingBag, Plus, FileText, Heart, Settings, Tag, Star, ShieldCheck, PoundSterling, X } from "lucide-react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
}

interface SidebarProps {
  role: "venue" | "supplier";
  onClose?: () => void;
}

const venueSidebarItems: SidebarItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard/venue",
  },
  {
    id: "orders",
    label: "Orders",
    icon: ShoppingBag,
    path: "/dashboard/venue/orders",
  },
  {
    id: "create-order",
    label: "Create New Order",
    icon: Plus,
    path: "/dashboard/venue/create-order",
  },
  {
    id: "statements",
    label: "Statements",
    icon: FileText,
    path: "/dashboard/venue/statements",
  },
  {
    id: "invoices",
    label: "22 veg invoices",
    icon: PoundSterling,
    path: "/dashboard/venue/invoices",
  },
  {
    id: "favourites",
    label: "Favourites",
    icon: Heart,
    path: "/dashboard/venue/favourites",
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    path: "/dashboard/venue/settings",
  },
];

const supplierSidebarItems: SidebarItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard/supplier",
  },
  {
    id: "manage-prices",
    label: "Manage prices",
    icon: Tag,
    path: "/dashboard/supplier/manage-price",
  },
  {
    id: "orders",
    label: "Orders",
    icon: ShoppingBag,
    path: "/dashboard/supplier/orders",
  },
  {
    id: "statements",
    label: "Statements",
    icon: FileText,
    path: "/dashboard/supplier/statements",
  },
  {
    id: "reviews",
    label: "Reviews",
    icon: Star,
    path: "/dashboard/supplier/reviews",
  },
  {
    id: "invoices",
    label: "22 veg invoices",
    icon: PoundSterling,
    path: "/dashboard/supplier/invoices",
  },
  {
    id: "credits",
    label: "Credit Requests",
    icon: ShieldCheck,
    path: "/dashboard/supplier/credit-requests",
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    path: "/dashboard/supplier/settings",
  },
];

function Sidebar({ role, onClose }: SidebarProps) {
  const sidebarItems = role === "venue" ? venueSidebarItems : supplierSidebarItems;

  return (
    <div className="w-70 h-full max-h-full lg:h-[calc(100vh-4rem)] bg-white rounded-3xl p-6 flex flex-col gap-6 overflow-y-auto shrink-0 overscroll-contain">
      {/* Logo */}
      <div
        className={`flex items-center px-2 py-1 ${onClose ? "justify-between" : "justify-center"}`}
      >
        <img
          src="/Icon/Logo.png"
          alt="Logo"
          className="w-35 h-auto object-contain"
        />

        {onClose && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.94 }}
            transition={{
              type: "spring",
              stiffness: 600,
              damping: 15,
            }}
            onClick={onClose}
            className="lg:hidden w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </motion.button>
        )}
      </div>

      {/* Menu */}
      <nav className="flex flex-col gap-3.5">
        {sidebarItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.id === "dashboard"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3.5 rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 ${isActive
                  ? "bg-forest-green text-white border-forest-green shadow-sm shadow-forest-green/20"
                  : "border-[#F4F4F4] bg-white text-[#4B5563] hover:border-gray-200 hover:bg-gray-50/50"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-5 w-5 shrink-0 ${isActive
                      ? "text-white"
                      : "text-[#6B7280]"
                      }`}
                  />
                  <span className="truncate">
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

export default memo(Sidebar);
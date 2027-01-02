import { memo } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  Plus,
  FileText,
  Heart,
  Settings,
  Tag,
  Star,
  ShieldCheck,
  PoundSterling,
  X,
  LogOut,
} from "lucide-react";
import { motion } from "framer-motion";
import { NavLink, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/hook";
import { logout } from "../../redux/features/auth/authSlice";
import { clearClientAuthData } from "../../utils/clearAuthStorage";
import { baseApi } from "../../redux/api/baseApi";
import { config } from "../../config/env";
import { toast } from "sonner";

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
    label: "22 Veg Invoices",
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
    id: "documents",
    label: "Legal Documents",
    icon: FileText,
    path: "/dashboard/venue/documents",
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
    label: "Manage Prices",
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
    label: "22 Veg Invoices",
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
    id: "documents",
    label: "Legal Documents",
    icon: FileText,
    path: "/dashboard/supplier/documents",
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    path: "/dashboard/supplier/settings",
  },
];

function Sidebar({ role, onClose }: SidebarProps) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth?.user);
  const accessToken = useAppSelector((state) => state.auth?.accessToken || state.auth?.token);

  const sidebarItems = role === "venue" ? venueSidebarItems : supplierSidebarItems;

  const displayName = user?.fullName || "Account";
  const displayEmail = user?.email || "";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    // Call logout directly so the request is not cancelled by the API cache
    // reset below. Send the current access token explicitly when available.
    const baseUrl = config.apiBaseUrl.replace(/\/$/, "");
    try {
      void fetch(`${baseUrl}/auth/logout`, {
        method: "POST",
        credentials: "include",
        keepalive: true,
        headers: accessToken
          ? { Authorization: `Bearer ${accessToken}` }
          : undefined,
      }).catch(() => {
        // Logout must succeed in the UI even when the backend request fails.
      });
    } catch {
      // Ignore network errors; local logout still continues.
    }

    dispatch(logout());
    clearClientAuthData();
    if (onClose) onClose();
    toast.success("Logged out successfully", {
      description: "You have been safely signed out.",
      duration: 3000,
    });
    navigate("/login", { replace: true });
    // Reset cached API data after the route has changed, so the dashboard
    // does not re-render with empty data and freeze the browser.
    window.setTimeout(() => {
      dispatch(baseApi.util.resetApiState());
    }, 0);
  };

  return (
    <div className="w-70 h-full max-h-full lg:h-[calc(100vh-4rem)] bg-white rounded-3xl p-6 flex flex-col justify-between overflow-y-auto shrink-0 overscroll-contain shadow-xs border border-[#F4F4F4]">
      {/* Top Section: Logo + Navigation */}
      <div className="flex flex-col gap-6">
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
              className="lg:hidden w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:text-gray-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </motion.button>
          )}
        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-2.5">
          {sidebarItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.id === "dashboard"}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 rounded-xl border px-4 py-3 text-[15px] font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-[#013220] text-white border-[#013220] shadow-sm shadow-[#013220]/20 font-semibold"
                      : "border-[#F4F4F4] bg-white text-[#4B5563] hover:text-[#0A0A0A] hover:border-gray-200 hover:bg-gray-50/70"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={`h-5 w-5 shrink-0 transition-colors ${
                        isActive ? "text-white" : "text-[#6B7280]"
                      }`}
                    />
                    <span className="truncate font-cormorant text-[15px]">{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: User Info & Logout Button */}
      <div className="pt-5 mt-6 border-t border-[#F1F5F9] flex flex-col gap-3">
        <div className="flex items-center gap-3 px-1">
          <div className="w-10 h-10 rounded-full bg-forest-green/10 text-forest-green font-bold flex items-center justify-center text-sm uppercase shrink-0 border border-forest-green/20 font-sans">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[15px] font-bold text-[#0F172A] truncate leading-tight">
              {displayName}
            </p>
            <p className="text-xs text-[#64748B] truncate mt-0.5 font-sans">
              {displayEmail}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-200/80 bg-red-50/60 hover:bg-red-50 text-red-600 hover:text-red-700 py-2.5 px-4 text-sm font-semibold transition-all duration-150 cursor-pointer shadow-2xs hover:shadow-xs active:scale-[0.98]"
        >
          <LogOut className="w-4 h-4 text-red-500" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}

export default memo(Sidebar);
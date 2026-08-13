import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { settingsMenu } from "../../../data/settingsMenu";
import { supplierSettingsMenu } from "../../../data/supplierSettingsMenu";

export default function SettingsSidebar() {
  const location = useLocation();
  const isSupplier = location.pathname.includes("/supplier");

  const basePath = isSupplier ? "/dashboard/supplier/settings" : "/dashboard/venue/settings";

  const menu = isSupplier ? supplierSettingsMenu : settingsMenu;

  return (
    <aside className="w-full h-fit bg-white rounded-2xl lg:rounded-3xl p-2.5 sm:p-3.5 lg:p-5 flex flex-row lg:flex-col gap-3 overflow-x-auto scrollbar-none border border-[#F4F4F4] shadow-xs max-w-full">
      <nav className="flex flex-row lg:flex-col gap-1.5 min-w-max lg:min-w-0 w-max lg:w-full">
        {menu.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={`${basePath}/${item.path}`}
              className={({ isActive }) =>
                [
                  "flex items-center gap-2.5 sm:gap-3 rounded-xl px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0",
                  isActive ? "bg-[#E8F5EE] text-[#013220] border border-[#013220]/20 font-semibold" : "text-[#4B5563] hover:bg-[#F3F4F6] border border-transparent font-medium",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <motion.span
                    initial={false}
                    animate={{ scale: isActive ? 1.05 : 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  >
                    <Icon className={`h-4 w-4 sm:h-4.5 sm:w-4.5 shrink-0 transition-colors ${isActive ? "text-[#013220]" : "text-[#6B7280]"}`} />
                  </motion.span>
                  <span className="font-cormorant text-[13px] sm:text-[14px] leading-5">
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
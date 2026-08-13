import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { settingsMenu } from "../../../data/settingsMenu";
import { supplierSettingsMenu } from "../../../data/supplierSettingsMenu";

export default function SettingsSidebar() {
  const location = useLocation();
  const isSupplier = location.pathname.includes("/supplier");

  const basePath = isSupplier
    ? "/dashboard/supplier/settings"
    : "/dashboard/venue/settings";

  const menu = isSupplier ? supplierSettingsMenu : settingsMenu;

  return (
    <aside className="w-full lg:w-[240px] h-fit bg-white rounded-[24px] p-4 sm:p-5 flex flex-row lg:flex-col gap-3 overflow-x-auto scrollbar-none shrink-0 border border-[#F4F4F4] shadow-xs">
      <nav className="flex flex-row lg:flex-col gap-1.5 shrink-0">
        {menu.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={`${basePath}/${item.path}`}
              className={({ isActive }) =>
                [
                  "flex items-center gap-3 rounded-[12px] px-3.5 py-2.5 text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0",
                  isActive
                    ? "bg-[#E8F5EE] text-[#013220] border border-[#013220]/20"
                    : "text-[#4B5563] hover:bg-[#F3F4F6] border border-transparent",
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
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 transition-colors ${
                        isActive ? "text-[#013220]" : "text-[#6B7280]"
                      }`}
                    />
                  </motion.span>
                  <span
                    className={`truncate font-cormorant text-[14px] leading-5 ${
                      isActive ? "font-semibold" : "font-medium"
                    }`}
                  >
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

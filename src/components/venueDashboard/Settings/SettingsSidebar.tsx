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
                  "flex items-center gap-3 sm:gap-3.5 rounded-xl px-3.5 sm:px-4 py-2.5 sm:py-3 text-[15px] sm:text-[16px] transition-all duration-200 whitespace-nowrap shrink-0",
                  isActive
                    ? "bg-[#013220] text-white border border-[#013220] font-bold shadow-sm shadow-[#013220]/20"
                    : "text-[#334155] hover:text-[#0A0A0A] hover:bg-[#F3F4F6] border border-transparent font-semibold",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <motion.span
                    initial={false}
                    animate={{ scale: isActive ? 1.06 : 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 25 }}
                  >
                    <Icon className={`h-5 w-5 shrink-0 transition-colors ${isActive ? "text-white" : "text-[#64748B]"}`} />
                  </motion.span>
                  <span className="font-cormorant text-[15px] sm:text-[16.5px] leading-5 tracking-wide">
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
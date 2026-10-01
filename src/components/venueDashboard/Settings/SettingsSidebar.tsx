import { NavLink, useLocation } from "react-router-dom";
import { settingsMenu } from "../../../data/settingsMenu";
import { supplierSettingsMenu } from "../../../data/supplierSettingsMenu";

export default function SettingsSidebar() {
  const location = useLocation();
  const isSupplier = location.pathname.includes("/supplier");

  const basePath = isSupplier ? "/dashboard/supplier/settings" : "/dashboard/venue/settings";

  const menu = isSupplier ? supplierSettingsMenu : settingsMenu;

  return (
    <aside className="w-full h-fit bg-white rounded-2xl lg:rounded-3xl p-3 sm:p-4 lg:p-5 flex flex-row lg:flex-col gap-3 overflow-x-auto scrollbar-none border border-[#F4F4F4] shadow-xs max-w-full">
      <nav className="flex flex-row lg:flex-col gap-2.5 min-w-max lg:min-w-0 w-max lg:w-full">
        {menu.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={`${basePath}/${item.path}`}
              className={({ isActive }) =>
                `flex items-center gap-3.5 rounded-xl border px-4 py-3 text-[15px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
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
                  <span className="truncate font-cormorant text-[15px]">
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
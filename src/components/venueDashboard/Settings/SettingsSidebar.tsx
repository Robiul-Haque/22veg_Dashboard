import { NavLink, useLocation } from "react-router-dom";
import { settingsMenu } from "../../../data/settingsMenu";

export default function SettingsSidebar() {
  const location = useLocation();

  const basePath = location.pathname.includes("/supplier")
    ? "/dashboard/supplier/settings"
    : "/dashboard/venue/settings";

  return (
    <aside className="w-[280px] h-auto lg:h-[calc(100vh-4rem)] bg-white rounded-[24px] p-6 flex flex-col gap-6 overflow-y-auto shrink-0">
      <div className="flex flex-col gap-3.5">
        {settingsMenu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={`${basePath}/${item.path}`}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl border border-gray-200 p-2 transition-all ${
                  isActive
                    ? "bg-primary text-white"
                    : "hover:bg-gray-50"
                }`
              }
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
}
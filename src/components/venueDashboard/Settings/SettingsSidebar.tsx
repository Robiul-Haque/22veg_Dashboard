import { NavLink } from "react-router-dom";
import { settingsMenu } from "../../../data/settingsMenu";

export default function SettingsSidebar() {
  return (
    <aside className="w-[255px] rounded-2xl bg-white p-4">
      <div className="space-y-4">
        {settingsMenu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl border border-gray-200 p-2 transition-all
                 ${
                   isActive
                     ? " bg-primary text-white"
                     : " hover:bg-gray-50"
                 }`
              }
            >
              <Icon size={20} />

              <span className="font-medium">
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </aside>
  );
}
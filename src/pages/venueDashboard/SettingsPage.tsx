import { Outlet } from "react-router-dom";
import SettingsSidebar from "../../components/venueDashboard/Settings/SettingsSidebar";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";

export const SettingsPage = () => {
  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
      {/* Header */}
      <WelcomeHeader
        userName="Sarah"
        onNotification={() => {}}
      />

      {/* Body */}
      <div className="flex flex-col lg:flex-row gap-5 items-start">
        <div className="shrink-0">
          <SettingsSidebar />
        </div>
        <div className="flex-1 min-w-0 rounded-[24px] bg-white border border-[#F4F4F4] p-6 sm:p-7 shadow-xs">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;

import { Outlet } from "react-router-dom";
import SettingsSidebar from "../../components/venueDashboard/Settings/SettingsSidebar";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";

export const SettingsPage = () => {
  return (
    <div className="space-y-8 font-cormorant">
      {/* Header */}
      <WelcomeHeader
        userName="Sarah"
        onCreateOrder={() => {}}
        onNotification={() => {}}
      />

      {/* Body */}
      <div className="flex flex-col lg:flex-row flex-1 gap-4">
        <div className="w-full lg:w-auto">
          <SettingsSidebar />
        </div>
        <div className="flex-1 min-w-0 rounded-2xl bg-white p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

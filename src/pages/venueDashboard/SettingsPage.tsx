import { Outlet } from "react-router-dom";
import SettingsSidebar from "../../components/venueDashboard/Settings/SettingsSidebar";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import { useState } from "react";

export const SettingsPage = () => {
  const [isSettingsMenuOpen, setIsSettingsMenuOpen] = useState(false);
  return (
    <div className="space-y-8 font-cormorant">
      {/* Header */}
      <WelcomeHeader
        userName="Sarah"
        onCreateOrder={() => { }}
        onNotification={() => { }}
      />

      <button
        onClick={() => setIsSettingsMenuOpen(true)}
        className="lg:hidden ..."
      >
        Settings Menu
      </button>
      
      {/* Body */}
      <div className="md:flex flex-1 gap-4">

        <div className="hidden lg:block">
          <SettingsSidebar />
        </div>
        <div className="flex-1 min-w-0 rounded-2xl bg-white p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
import { Outlet } from "react-router-dom";
import SettingsSidebar from "../../components/venueDashboard/Settings/SettingsSidebar";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import { useAppSelector } from "../../redux/hook";

export const SettingsPage = () => {
  const user = useAppSelector((state) => state.auth.user);
  const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
      {/* Header */}
      <WelcomeHeader
        userName={userFirstName}
      />

      {/* Body */}
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 items-start w-full min-w-0 max-w-full">
        <div className="w-full lg:w-64 lg:shrink-0 min-w-0 max-w-full">
          <SettingsSidebar />
        </div>
        <div className="flex-1 w-full min-w-0 rounded-3xl bg-white border border-[#F4F4F4] p-4 sm:p-7 shadow-xs">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
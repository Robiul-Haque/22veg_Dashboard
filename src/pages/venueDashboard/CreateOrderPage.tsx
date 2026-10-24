import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import QuickActions from "../../components/venueDashboard/CreateOrder/Overview/QuickActions";
import { useAppSelector } from "../../redux/hook";

export const CreateOrderPage: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);
  const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
      {/* Welcome */}
      <WelcomeHeader
        userName={userFirstName}
      />

      {/* QuickActions */}
      <QuickActions />
    </div>
  );
};

export default CreateOrderPage;
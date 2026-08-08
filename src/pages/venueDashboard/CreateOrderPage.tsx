import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import QuickActions from "../../components/venueDashboard/CreateOrder/Overview/QuickActions";

export const CreateOrderPage: React.FC = () => {
  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
      {/* Welcome */}
      <WelcomeHeader
        userName="Sarah"
        onNotification={() => { }}
      />

      {/* QuickActions */}
      <QuickActions />
    </div>
  );
};

export default CreateOrderPage;
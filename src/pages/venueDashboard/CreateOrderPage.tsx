import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import QuickActions from "../../components/venueDashboard/CreateOrder/Overview/QuickActions";

export const CreateOrderPage: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <WelcomeHeader
        userName="Sarah"
        onCreateOrder={() => { }}
        onNotification={() => { }}
      />

      {/* QuickActions */}
      <QuickActions />
    </div>
  );
};

export default CreateOrderPage;
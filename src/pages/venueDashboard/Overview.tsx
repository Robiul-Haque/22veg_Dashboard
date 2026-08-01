import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";
import { useNavigate } from "react-router-dom";
import DeliveryDetails from "../../components/venueDashboard/Confirm/DeliveryDetails";
import OrderSummary from "../../components/venueDashboard/CreateOrder/Overview2/OrderSummary";

export const Overview: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="space-y-8">
            {/* Welcome */}
            <WelcomeHeader
                userName="Sarah"
                onCreateOrder={() => { }}
                onNotification={() => { }}
            />

            {/* Page Header */}
            <PageSectionHeader
                title="Create New Order"
                current="Delivery Details"
                onBack={() => navigate(-1)}
            />

            {/* Stepper */}
            <OrderStepper current={3} />

            {/* Content */}
            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,7fr)_minmax(340px,3fr)] gap-6 items-start">

                <div className="min-w-0">
                    <DeliveryDetails />
                </div>

                <div className="xl:sticky xl:top-6">
                    <OrderSummary />
                </div>

            </div>
        </div>
    );
};
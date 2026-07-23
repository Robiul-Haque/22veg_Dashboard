import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";
import { useNavigate } from "react-router-dom";
import ProductSection from "../../components/venueDashboard/CreateOrder/SearchProduct/ProductSection";
import CurrentOrder from "../../components/venueDashboard/CreateOrder/SearchProduct/CurrentOrder";

export const StartSearch: React.FC = () => {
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
                current="Search Products"
                onBack={() => navigate(-1)}
            />

            {/* Stepper */}
            <OrderStepper current={1} />

            {/* Content */}
            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,7fr)_minmax(340px,3fr)] gap-6 items-start">
                {/* Left */}
                <div className="min-w-0">
                    <ProductSection />
                </div>

                {/* Right */}
                <div className="xl:sticky xl:top-6">
                    <CurrentOrder />
                </div>
            </div>
        </div>
    );
};
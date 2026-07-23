import { useNavigate } from "react-router-dom";

import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import PageSectionHeader from "../../components/ui/PageSectionHeader";
import OrderStepper from "../../components/ui/OrderStepper";

import CompareSupplierSection from "../../components/venueDashboard/CreateOrder/CompareSupplier/CompareSupplierSection";

export default function () {
    const navigate = useNavigate();

    return (
        <div className="space-y-8">
            {/* Welcome */}
            <WelcomeHeader
                userName="Sarah"
                onCreateOrder={() => {}}
                onNotification={() => {}}
            />

            {/* Header */}
            <PageSectionHeader
                title="Create New Order"
                current="Compare Suppliers"
                onBack={() => navigate(-1)}
            />

            {/* Stepper */}
            <OrderStepper current={2} />

            {/* Compare Supplier */}
            <CompareSupplierSection />
        </div>
    );
}
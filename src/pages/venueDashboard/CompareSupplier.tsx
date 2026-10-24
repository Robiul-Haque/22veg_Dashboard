import { useNavigate } from "react-router-dom";

import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import PageSectionHeader from "../../components/ui/PageSectionHeader";
import OrderStepper from "../../components/ui/OrderStepper";

import CompareSupplierSection from "../../components/venueDashboard/CreateOrder/CompareSupplier/CompareSupplierSection";
import { useAppSelector } from "../../redux/hook";

export default function CompareSupplier() {
    const navigate = useNavigate();
    const user = useAppSelector((state) => state.auth.user);
    const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

    return (
        <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
            {/* Welcome */}
            <WelcomeHeader
                userName={userFirstName}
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
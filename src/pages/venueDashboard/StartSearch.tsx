import { useNavigate } from "react-router-dom";
import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";
import ProductGrid from "../../components/venueDashboard/CreateOrder/ProductGrid";
import { useCreateOrder } from "../../hooks/useCreateOrder";

export const StartSearch: React.FC = () => {
    const {
        products,
        updateQuantity,
    } = useCreateOrder();

    const handleAdd = (
        productId: string,
        variantId: string,
        quantity: number
    ) => {
        updateQuantity(
            productId,
            variantId,
            quantity
        );
    };
    const navigate = useNavigate()
    return (
        <div className="space-y-8">
            {/* Welcome */}
            <WelcomeHeader
                userName="Sarah"
                onCreateOrder={() => { }}
                onNotification={() => { }}
            />

            {/* PageSectionHeader */}
            <PageSectionHeader
                title="Create New Order"
                current="Search Products"
                onBack={() => navigate(-1)}
            />
            {/* Stepper */}
            <OrderStepper current={1} />

            {/* Products */}
            <ProductGrid
                products={products}
                onAdd={handleAdd}
            />
        </div>
    );
};
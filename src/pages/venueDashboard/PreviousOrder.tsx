import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import PreviousOrderGrid from "../../components/venueDashboard/CreateOrder/PreviousOrder/PreviousOrderGrid";

import mockPreviousOrder from "../../data/mockPreviousOrder";
import PreviousOrderHeader from "../../components/venueDashboard/CreateOrder/PreviousOrder/PreviousOrderHeader";

export const PreviousOrder: React.FC = () => {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");

    const filteredOrders = useMemo(() => {
        const keyword = search.toLowerCase();

        return mockPreviousOrder.filter(
            (order) =>
                order.supplier.toLowerCase().includes(keyword) ||
                order.date.toLowerCase().includes(keyword)
        );
    }, [search]);

    return (
        <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
            <WelcomeHeader
                userName="Sarah"
                onNotification={() => { }}
            />

            <PageSectionHeader
                title="Create New Order"
                current="Search Products"
                onBack={() => navigate(-1)}
            />

            <PreviousOrderHeader
                search={search}
                onSearch={setSearch}
            />

            <PreviousOrderGrid
                orders={filteredOrders}
            />
        </div>
    );
};

export default PreviousOrder;
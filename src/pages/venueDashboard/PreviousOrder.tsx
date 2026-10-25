import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import PreviousOrderGrid from "../../components/venueDashboard/CreateOrder/PreviousOrder/PreviousOrderGrid";
import PreviousOrderHeader from "../../components/venueDashboard/CreateOrder/PreviousOrder/PreviousOrderHeader";

import { useAppSelector } from "../../redux/hook";
import { useGetVenueOrdersQuery } from "../../redux/features/order/orderApi";

export const PreviousOrder: React.FC = () => {
    const navigate = useNavigate();

    const user = useAppSelector((state) => state.auth.user);
    const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

    const { data: response, isLoading } = useGetVenueOrdersQuery({ limit: 50 });
    const backendOrders = response?.data || [];

    const [search, setSearch] = useState("");

    const mappedOrders = useMemo(() => {
        return backendOrders.map((o) => {
            const supplierName =
                o.supplier?.company?.tradingName ||
                o.supplier?.company?.companyName ||
                o.supplier?.fullName ||
                'Supplier';

            const formattedDate = new Date(o.createdAt).toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
            });

            const breakdown = (o.items || []).map((it) => ({
                name: it.name || it.product?.name || it.productName || 'Produce',
                quantity: it.quantity,
                unitPrice: `£${Number(it.unitPrice || 0).toFixed(2)}`,
                packPrice: `£${Number(it.totalPrice || it.unitPrice * it.quantity || 0).toFixed(2)}`,
            }));

            return {
                id: o.orderNumber || o.id,
                orderId: o.id,
                supplierId: o.supplierId,
                date: formattedDate,
                supplier: supplierName,
                items: o.items?.length || 0,
                price: `£${Number(o.total || 0).toFixed(2)}`,
                total: `£${Number(o.total || 0).toFixed(2)}`,
                breakdown,
            };
        });
    }, [backendOrders]);

    const filteredOrders = useMemo(() => {
        const keyword = search.toLowerCase();

        return mappedOrders.filter(
            (order) =>
                order.supplier.toLowerCase().includes(keyword) ||
                order.date.toLowerCase().includes(keyword)
        );
    }, [mappedOrders, search]);

    const handleReorder = (order: any) => {
        try {
            const cartItems = (order.breakdown || []).map((it: any, idx: number) => ({
                id: String(idx + 1),
                product: {
                    id: String(idx + 1),
                    name: it.name,
                    unit: "1 Box",
                    price: parseFloat(it.unitPrice.replace(/[^0-9.]/g, "")) || 3.5,
                },
                name: it.name,
                unit: "1 Box",
                quantity: it.quantity || 1,
            }));
            sessionStorage.setItem("venue_active_cart", JSON.stringify(cartItems));

            if (order.supplierId || order.supplier) {
                sessionStorage.setItem("venue_selected_supplier", JSON.stringify({
                    id: order.supplierId,
                    supplierId: order.supplierId,
                    name: order.supplier,
                }));
            }
        } catch (_) {}
        navigate("/dashboard/venue/confirm");
    };

    return (
        <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
            <WelcomeHeader
                userName={userFirstName}
            />

            <PageSectionHeader
                title="Create New Order"
                current="Previous Orders"
                onBack={() => navigate(-1)}
            />

            <PreviousOrderHeader
                search={search}
                onSearch={setSearch}
            />

            {isLoading ? (
                <div className="bg-white rounded-3xl p-12 border border-[#F4F4F4] flex flex-col items-center justify-center gap-2">
                    <p className="font-cormorant text-base text-[#64748B]">Loading past orders...</p>
                </div>
            ) : filteredOrders.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 border border-[#F4F4F4] flex flex-col items-center justify-center gap-2">
                    <p className="font-cormorant text-base text-[#64748B]">No previous orders found.</p>
                </div>
            ) : (
                <PreviousOrderGrid
                    orders={filteredOrders}
                    onReorder={handleReorder}
                />
            )}
        </div>
    );
};

export default PreviousOrder;
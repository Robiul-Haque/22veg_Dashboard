import { useState } from "react";
import { useNavigate } from "react-router-dom";

import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";
import DeliveryDetails from "../../components/venueDashboard/Confirm/DeliveryDetails";
import OrderSummary from "../../components/venueDashboard/Confirm/OrderSummary";
import { useAppSelector } from "../../redux/hook";
import { useCreateVenueOrderMutation } from "../../redux/features/order/orderApi";
import { useGetFavouritesQuery } from "../../redux/features/favourite/favouriteApi";
import { toast } from "sonner";
import { showErrorToast } from "../../utils/toastError";

export const Confirm: React.FC = () => {

    const navigate = useNavigate();
    const [createVenueOrder] = useCreateVenueOrderMutation();
    const { data: favsResponse } = useGetFavouritesQuery();
    const defaultSupplierId = favsResponse?.data?.[0]?.supplierId;

    const targetSupplierId =
        (typeof window !== "undefined" ? sessionStorage.getItem("venue_selected_supplier_id") : null) ||
        defaultSupplierId;
    const targetSupplierName =
        (typeof window !== "undefined" ? sessionStorage.getItem("venue_selected_supplier_name") : null) ||
        favsResponse?.data?.find((f) => f.supplierId === targetSupplierId)?.name ||
        favsResponse?.data?.[0]?.name ||
        "Kent Veg Box Ltd";


    const [items, setItems] = useState<any[]>(() => {
        try {
            const saved = sessionStorage.getItem("venue_active_cart");
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed.map((item: any, idx: number) => ({
                        id: item.product?.id || item.id || String(idx + 1),
                        product: item.product?.name || item.name || "Produce Item",
                        unit: item.product?.unit || item.unit || "1 Box",
                        quantity: item.quantity || 1,
                        unitPrice: Number(item.product?.price || item.unitPrice || 3.50),
                    }));
                }
            }
        } catch (_) {}
        return [];
    });

    const increaseQuantity = (id: string) => {
        setItems(prev => {
            const next = prev.map(item =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            );
            try { sessionStorage.setItem("venue_active_cart", JSON.stringify(next)); } catch (_) {}
            return next;
        });
    };

    const decreaseQuantity = (id: string) => {
        setItems(prev => {
            const next = prev
                .map(item =>
                    item.id === id
                        ? {
                            ...item,
                            quantity: item.quantity - 1
                        }
                        : item
                )
                .filter(item => item.quantity > 0);
            try { sessionStorage.setItem("venue_active_cart", JSON.stringify(next)); } catch (_) {}
            return next;
        });
    };

    const subtotal =
        items.reduce(
            (acc, item) =>
                acc + item.quantity * item.unitPrice,
            0
        );

    const delivery = items.length > 0 ? 5.00 : 0;
    const total = subtotal + delivery;

    const user = useAppSelector((state) => state.auth.user);
    const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

    const handlePlaceOrder = async () => {
        try {
            if (items.length === 0) {
                toast.error("Please add at least one item before placing the order.");
                return;
            }
            if (!targetSupplierId) {
                toast.error("Supplier information is required. Please check your favourites.");
                return;
            }

            await createVenueOrder({
                supplierId: targetSupplierId,
                items: items.map((it) => ({
                    name: it.product,
                    quantity: it.quantity,
                    unitPrice: it.unitPrice,
                })),
                deliveryDate: new Date(Date.now() + 86400000).toISOString(),
                deliveryTime: "Morning (08:00 - 12:00)",
                deliveryNotes: "Standard delivery entrance",
            }).unwrap();

            try {
                sessionStorage.removeItem("venue_active_cart");
                sessionStorage.removeItem("venue_selected_supplier_id");
                sessionStorage.removeItem("venue_selected_supplier_name");
            } catch (_) {}
            toast.success("Order placed successfully!");
            navigate("/dashboard/venue/orders");
        } catch (err: any) {
            showErrorToast(err, "Failed to place order");
        }
    };

    return (
        <div className="space-y-4 sm:space-y-6 font-cormorant text-left">

            <WelcomeHeader
                userName={userFirstName}
            />

            <PageSectionHeader
                title="Create New Order"
                current="Confirm Order"
                onBack={() => navigate(-1)}
            />

            <OrderStepper current={4} />

            <div className=" grid  grid-cols-1  xl:grid-cols-[7fr_3fr] gap-6  items-start ">
                {/* LEFT */}
                <DeliveryDetails />

                {/* RIGHT */}

                <div className="xl:sticky xl:top-6">

                    <OrderSummary
                        items={items}
                        supplierName={targetSupplierName}
                        onIncrease={increaseQuantity}
                        onDecrease={decreaseQuantity}
                        subtotal={subtotal}
                        delivery={delivery}
                        total={total}
                        onAddProduct={() => {
                            navigate("/dashboard/venue/start-search")
                        }}
                        onPayAccount={handlePlaceOrder}
                        onPayCard={handlePlaceOrder}
                        onBack={() => {
                            navigate(-1)
                        }}
                    />

                </div>


            </div>


        </div>
    );
};

export default Confirm;
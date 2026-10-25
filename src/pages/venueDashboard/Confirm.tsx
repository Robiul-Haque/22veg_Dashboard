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

    const [selectedSupplier] = useState<any>(() => {
        try {
            const saved = sessionStorage.getItem("venue_selected_supplier");
            if (saved) return JSON.parse(saved);
        } catch (_) {}
        return null;
    });

    const activeSupplierId = selectedSupplier?.id || selectedSupplier?.supplierId || defaultSupplierId;
    const activeSupplierName = selectedSupplier?.name || favsResponse?.data?.[0]?.name || "Kent Veg Box Ltd";


    const toStorageCart = (list: any[]) => {
        return list.map(item => ({
            id: item.id,
            product: {
                id: item.id,
                name: typeof item.product === 'object' ? item.product.name : item.product,
                unit: item.unit,
                price: item.unitPrice,
            },
            name: typeof item.product === 'object' ? item.product.name : item.product,
            unit: item.unit,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
        }));
    };

    const [items, setItems] = useState<any[]>(() => {
        try {
            const saved = sessionStorage.getItem("venue_active_cart");
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed
                        .filter((item: any) => {
                            if (!item) return false;
                            const name =
                                (typeof item.product === "object" && item.product?.name) ||
                                (typeof item.product === "string" && item.product.trim()) ||
                                item.name;
                            return Boolean(name) && Number(item.quantity) > 0;
                        })
                        .map((item: any, idx: number) => {
                            const name =
                                (typeof item.product === "object" && item.product?.name) ||
                                (typeof item.product === "string" ? item.product : "") ||
                                item.name ||
                                "Produce Item";
                            const unit =
                                (typeof item.product === "object" && (item.product?.unit || item.product?.pack)) ||
                                item.unit ||
                                item.pack ||
                                "1 Box";
                            const id = String(
                                (typeof item.product === "object" && item.product?.id) ||
                                item.id ||
                                idx + 1
                            );
                            const price = Number(
                                (typeof item.product === "object" && item.product?.price) ||
                                item.unitPrice ||
                                item.price ||
                                3.50
                            );

                            return {
                                id,
                                product: name,
                                unit,
                                quantity: Number(item.quantity || 1),
                                unitPrice: price,
                            };
                        });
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
            try { sessionStorage.setItem("venue_active_cart", JSON.stringify(toStorageCart(next))); } catch (_) {}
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
            try { sessionStorage.setItem("venue_active_cart", JSON.stringify(toStorageCart(next))); } catch (_) {}
            return next;
        });
    };



    const subtotal =
        items.reduce(
            (acc, item) =>
                acc + item.quantity * item.unitPrice,
            0
        );


    const delivery = 69.23;


    const total = subtotal + delivery;



    const user = useAppSelector((state) => state.auth.user);
    const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

    const handlePlaceOrder = async () => {
        try {
            if (items.length === 0) {
                toast.error("Please add at least one item before placing the order.");
                return;
            }
            if (!activeSupplierId) {
                toast.error("Supplier information is required. Please select a supplier.");
                return;
            }

            await createVenueOrder({
                supplierId: activeSupplierId,
                items: items.map((it) => ({
                    name: typeof it.product === 'object' && it.product?.name ? it.product.name : (typeof it.product === 'string' ? it.product : (it.name || "Produce Item")),
                    quantity: it.quantity,
                    unitPrice: it.unitPrice,
                })),
                deliveryDate: new Date(Date.now() + 86400000).toISOString(),
                deliveryTime: "Morning (08:00 - 12:00)",
                deliveryNotes: "Standard delivery entrance",
            }).unwrap();

            try {
                sessionStorage.removeItem("venue_active_cart");
                sessionStorage.removeItem("venue_selected_supplier");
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

                        onIncrease={increaseQuantity}

                        onDecrease={decreaseQuantity}

                        subtotal={subtotal}

                        delivery={delivery}

                        total={total}

                        supplierName={activeSupplierName}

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
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";
import DeliveryDetails from "../../components/venueDashboard/Confirm/DeliveryDetails";
import OrderSummary from "../../components/venueDashboard/Confirm/OrderSummary";
import { useAppSelector } from "../../redux/hook";
import { useCreateVenueOrderMutation } from "../../redux/features/order/orderApi";
import { useGetFavouritesQuery, useGetAllSuppliersQuery } from "../../redux/features/favourite/favouriteApi";
import { toast } from "sonner";
import { showErrorToast } from "../../utils/toastError";
import { parsePriceValue } from "../../utils/priceHelpers";

export const Confirm: React.FC = () => {

    const navigate = useNavigate();
    const [createVenueOrder] = useCreateVenueOrderMutation();
    const { data: favsResponse } = useGetFavouritesQuery();
    const { data: allSuppliersResponse } = useGetAllSuppliersQuery();
    const defaultSupplierId = favsResponse?.data?.[0]?.supplierId || allSuppliersResponse?.data?.[0]?.supplierId;

    const [selectedSupplier] = useState<any>(() => {
        try {
            const saved = sessionStorage.getItem("venue_selected_supplier");
            if (saved) return JSON.parse(saved);
        } catch (_) {}
        return null;
    });

    const activeSupplierName = selectedSupplier?.name || favsResponse?.data?.[0]?.name || allSuppliersResponse?.data?.[0]?.name || "Thames Valley Fresh";

    // Resolve robust supplier ID matching DB
    const resolveSupplierId = () => {
        const rawId = selectedSupplier?.id || selectedSupplier?.supplierId;
        const availableSuppliers = [...(allSuppliersResponse?.data || []), ...(favsResponse?.data || [])];

        // 1. If valid DB cuid (starts with cm or length >= 20 without sup_ prefix)
        if (rawId && typeof rawId === 'string' && !rawId.startsWith('sup_') && rawId.length >= 20) {
            return rawId;
        }

        // 2. Match by supplier name
        if (activeSupplierName) {
            const matched = availableSuppliers.find((s: any) =>
                s.name?.toLowerCase().includes(activeSupplierName.toLowerCase()) ||
                activeSupplierName.toLowerCase().includes(s.name?.toLowerCase())
            );
            if (matched) {
                const sId = matched.supplierId || (matched as any).id;
                if (sId) return sId;
            }
        }

        return defaultSupplierId;
    };

    const activeSupplierId = resolveSupplierId();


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
                            const rawPrice =
                                (typeof item.product === "object" && item.product?.price !== undefined)
                                    ? item.product.price
                                    : (item.unitPrice !== undefined ? item.unitPrice : item.price);
                            const price = parsePriceValue(rawPrice);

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


    const delivery = selectedSupplier?.deliveryFee
        ? parsePriceValue(selectedSupplier.deliveryFee) || 5.0
        : 5.0;

    const total = subtotal + delivery;

    const user = useAppSelector((state) => state.auth.user);
    const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

    const handlePlaceOrder = async (paymentMethod: 'credit' | 'card' = 'credit') => {
        try {
            if (items.length === 0) {
                toast.error("Please add at least one item before placing the order.");
                return;
            }

            const targetSupplierId = activeSupplierId || resolveSupplierId();
            if (!targetSupplierId) {
                toast.error("Supplier information is required. Please select an active supplier.");
                return;
            }

            await createVenueOrder({
                supplierId: targetSupplierId,
                items: items.map((it) => {
                    const isValidCuid = typeof it.id === 'string' && it.id.startsWith('cm') && it.id.length >= 20;
                    return {
                        productId: isValidCuid ? it.id : undefined,
                        name: typeof it.product === 'object' && it.product?.name ? it.product.name : (typeof it.product === 'string' ? it.product : (it.name || "Produce Item")),
                        quantityDescription: it.unit || "1 Box",
                        unit: it.unit || "1 Box",
                        quantity: Number(it.quantity || 1),
                        unitPrice: Number(it.unitPrice || 0),
                    };
                }),
                deliveryDate: new Date(Date.now() + 86400000).toISOString(),
                deliveryTime: "Morning (08:00 - 12:00)",
                deliveryNotes: `Standard delivery entrance. Payment Method: ${paymentMethod === 'card' ? 'Card (Stripe)' : 'Trade Credit Account'}`,
            } as any).unwrap();

            try {
                sessionStorage.removeItem("venue_active_cart");
                sessionStorage.removeItem("venue_selected_supplier");
            } catch (_) {}
            toast.success(
                paymentMethod === 'card'
                    ? "Order placed successfully! (Payment method: Card/Stripe)"
                    : "Order placed successfully! (Payment method: On Account)"
            );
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


                        onPayAccount={() => handlePlaceOrder('credit')}

                        onPayCard={() => handlePlaceOrder('card')}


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
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";
import DeliveryDetails from "../../components/venueDashboard/Confirm/DeliveryDetails";
import OrderSummary from "../../components/venueDashboard/Confirm/OrderSummary";
import { useAppSelector } from "../../redux/hook";
import { parsePriceValue } from "../../utils/priceHelpers";

export const Confirm: React.FC = () => {

    const navigate = useNavigate();

    const [selectedSupplier] = useState<any>(() => {
        try {
            const saved = sessionStorage.getItem("venue_selected_supplier");
            if (saved) return JSON.parse(saved);
        } catch (_) {}
        return null;
    });

    const activeSupplierName = selectedSupplier?.name || "Selected supplier";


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


    const delivery = selectedSupplier?.deliveryFee !== undefined && selectedSupplier?.deliveryFee !== null
        ? parsePriceValue(selectedSupplier.deliveryFee)
        : 15;

    const total = subtotal + delivery;

    const user = useAppSelector((state) => state.auth.user);
    const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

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
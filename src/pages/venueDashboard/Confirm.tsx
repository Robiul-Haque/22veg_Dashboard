import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";
import DeliveryDetails from "../../components/venueDashboard/Confirm/DeliveryDetails";
import OrderSummary from "../../components/venueDashboard/Confirm/OrderSummary";
import StripePaymentModal from "../../components/venueDashboard/Confirm/StripePaymentModal";
import { useAppSelector } from "../../redux/hook";
import { useCreateVenueOrderMutation } from "../../redux/features/order/orderApi";
import { useCreateStripeOrderCheckoutMutation } from "../../redux/features/settings/supplierSettingsApi";
import { parsePriceValue } from "../../utils/priceHelpers";
import { showErrorToast } from "../../utils/toastError";

interface CartItemProduct {
  id: string;
  name: string;
  unit?: string;
  pack?: string;
  price?: number;
}

interface CartItem {
  id: string;
  product: string;
  productObj?: CartItemProduct;
  name: string;
  unit: string;
  quantity: number;
  unitPrice: number;
}

interface SelectedSupplier {
  id?: string;
  supplierId?: string;
  name?: string;
  deliveryFee?: number | string;
}

interface StripeError {
  message?: string;
  type?: string;
  code?: string;
}

export const Confirm: React.FC = () => {
  const navigate = useNavigate();
  const [createVenueOrder] = useCreateVenueOrderMutation();
  const [createStripeOrderCheckout] = useCreateStripeOrderCheckoutMutation();

  const [selectedSupplier] = useState<SelectedSupplier | null>(() => {
        try {
            const saved = sessionStorage.getItem("venue_selected_supplier");
            if (saved) return JSON.parse(saved) as SelectedSupplier;
        } catch (_) {}
        return null;
    });

    const activeSupplierName = selectedSupplier?.name || "Selected supplier";
    const supplierId = selectedSupplier?.id || selectedSupplier?.supplierId;

    const [paymentClientSecret, setPaymentClientSecret] = useState<string | null>(null);
    const [orderIdForPayment, setOrderIdForPayment] = useState<string | null>(null);
    const [isOrderProcessing, setIsOrderProcessing] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<'CARD' | 'ON_ACCOUNT'>('CARD');

    const toStorageCart = (list: CartItem[]) => {
        return list.map((item: CartItem) => ({
            id: item.id,
            product: item.product,
            productObj: item.productObj,
            name: item.name,
            unit: item.unit,
            quantity: item.quantity,
            unitPrice: item.unitPrice,
        }));
    };

    const [items, setItems] = useState<CartItem[]>(() => {
        try {
            const saved = sessionStorage.getItem("venue_active_cart");
            if (saved) {
                const parsed = JSON.parse(saved) as unknown as CartItem[];
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed
                        .filter((item: CartItem) => {
                            if (!item) return false;
                            const name =
                                (typeof item.product === "string" ? item.product.trim() : "") ||
                                item.name;
                            return Boolean(name) && Number(item.quantity) > 0;
                        })
                        .map((item: CartItem, idx: number) => {
                            const productObj = item.productObj;
                            const name =
                                productObj?.name ||
                                (typeof item.product === "string" ? item.product : "") ||
                                item.name ||
                                "Produce Item";
                            const unit =
                                (productObj?.unit || productObj?.pack) ||
                                item.unit ||
                                "1 Box";
                            const id = String(
                                productObj?.id || item.id || idx + 1
                            );
                            const rawPrice =
                                productObj?.price !== undefined
                                    ? productObj.price
                                    : item.unitPrice;
                            const price = parsePriceValue(rawPrice);

                            return {
                                id,
                                product: name,
                                productObj,
                                name,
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

    const handlePlaceOrder = async () => {
        if (!supplierId) {
            toast.error("Supplier not selected. Please go back and choose a supplier.");
            return;
        }
        if (items.length === 0) {
            toast.error("Your cart is empty.");
            return;
        }

        setIsOrderProcessing(true);

        try {
            const orderResult = await createVenueOrder({
                supplierId,
                paymentMethod,
                items: items.map((i) => ({
                    productId: i.id,
                    quantity: i.quantity,
                })),
            }).unwrap();

            const orderId = orderResult.data?.id || orderResult.data?.orderNumber;
            if (!orderId) {
                throw new Error("Order created but no order ID returned.");
            }

            if (paymentMethod === 'ON_ACCOUNT') {
                try { sessionStorage.removeItem("venue_active_cart"); } catch (_) {}
                toast.success("Order placed on account. Invoice issued.");
                navigate(`/dashboard/venue/orders/${orderId}`);
                return;
            }

            const stripeResult = await createStripeOrderCheckout({
                orderId: String(orderId),
            }).unwrap();

            const clientSecret = stripeResult.data?.clientSecret;
            if (!clientSecret) {
                throw new Error("Stripe payment intent could not be created.");
            }

            setOrderIdForPayment(String(orderId));
            setPaymentClientSecret(clientSecret);
            setShowPaymentModal(true);
        } catch (err) {
            const stripeError = err as StripeError;
            showErrorToast(stripeError, "Failed to place order");
        } finally {
            setIsOrderProcessing(false);
        }
    };

    const handlePaymentSuccess = () => {
        setShowPaymentModal(false);
        setPaymentClientSecret(null);
        setOrderIdForPayment(null);
        try {
            sessionStorage.removeItem("venue_active_cart");
        } catch (_) {}
        toast.success("Payment successful! Your order has been placed.");
        if (orderIdForPayment) {
            navigate(`/dashboard/venue/orders/${orderIdForPayment}`);
        } else {
            navigate("/dashboard/venue/orders");
        }
    };

    const handlePaymentError = (err: StripeError) => {
        toast.error(err?.message || "Payment failed. Please try again.");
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
                    <div className="mb-4 rounded-lg border border-gray-200 bg-white p-4">
                        <label className="block text-sm font-semibold mb-2">Payment method</label>
                        <select
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value as 'CARD' | 'ON_ACCOUNT')}
                            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                        >
                            <option value="CARD">Card (Stripe)</option>
                            <option value="ON_ACCOUNT">On account (approved venues only)</option>
                        </select>
                    </div>

                    <OrderSummary
                        items={items.map(({ id, product, unit, quantity, unitPrice }) => ({
                            id,
                            product,
                            unit,
                            quantity,
                            unitPrice,
                        }))}
                        onIncrease={increaseQuantity}
                        onDecrease={decreaseQuantity}
                        subtotal={subtotal}
                        delivery={delivery}
                        total={total}
                        supplierName={activeSupplierName}
                        onPlaceOrder={handlePlaceOrder}
                        isProcessing={isOrderProcessing}
                        onAddProduct={() => {
                            navigate("/dashboard/venue/start-search");
                        }}
                        onBack={() => {
                            navigate(-1);
                        }}
                    />

                    <StripePaymentModal
                        isOpen={showPaymentModal}
                        clientSecret={paymentClientSecret || ""}
                        onClose={() => setShowPaymentModal(false)}
                        onSuccess={handlePaymentSuccess}
                        onError={handlePaymentError}
                    />

                </div>


            </div>


        </div>
    );
};

export default Confirm;
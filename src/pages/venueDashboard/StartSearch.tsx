import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";

import ProductSection from "../../components/venueDashboard/CreateOrder/SearchProduct/ProductSection";
import CurrentOrder from "../../components/venueDashboard/CreateOrder/SearchProduct/CurrentOrder";
import MobileBasketBar from "../../components/venueDashboard/CreateOrder/SearchProduct/MobileBasketBar";
import MobileBasketDrawer from "../../components/venueDashboard/CreateOrder/SearchProduct/MobileBasketDrawer";

import { useAppSelector } from "../../redux/hook";
import { useGetVenueProductsQuery, useToggleProductFavouriteMutation } from "../../redux/features/product/productApi";
import { showErrorToast } from "../../utils/toastError";

export const StartSearch: React.FC = () => {
    const navigate = useNavigate();

    const user = useAppSelector((state) => state.auth.user);
    const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

    const { data: productsResponse } = useGetVenueProductsQuery();
    const [toggleProductFavouriteMutation] = useToggleProductFavouriteMutation();
    const [search, setSearch] = useState("");
    const [isBasketDrawerOpen, setIsBasketDrawerOpen] = useState(false);

    const saveCartToStorage = (updated: any[]) => {
        try {
            sessionStorage.setItem("venue_active_cart", JSON.stringify(updated));
        } catch (_) {}
    };

    // ---------------- Current Order (sanitized) ----------------
    const [currentOrder, setCurrentOrder] = useState<any[]>(() => {
        try {
            const saved = sessionStorage.getItem("venue_active_cart");
            if (saved) {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) {
                    return parsed
                        .filter((it: any) => {
                            if (!it || typeof it !== "object") return false;
                            const hasName =
                                (typeof it.product === "object" && it.product?.name) ||
                                (typeof it.product === "string" && it.product.trim()) ||
                                it.name;
                            return Boolean(hasName) && Number(it.quantity) > 0;
                        })
                        .map((it: any, idx: number) => {
                            const name =
                                (typeof it.product === "object" && it.product?.name) ||
                                (typeof it.product === "string" ? it.product : "") ||
                                it.name ||
                                "Produce Item";
                            const unit =
                                (typeof it.product === "object" && (it.product?.unit || it.product?.pack)) ||
                                it.unit ||
                                it.pack ||
                                "1 Box";
                            const price = Number(
                                (typeof it.product === "object" && it.product?.price) ||
                                    it.price ||
                                    it.unitPrice ||
                                    4.5
                            );
                            const id = String(it.product?.id || it.id || idx);

                            return {
                                id,
                                product: {
                                    id,
                                    name,
                                    category: it.product?.category || it.category || "General",
                                    type: "Produce",
                                    pack: it.product?.pack || it.pack || "1 Box",
                                    unit,
                                    price,
                                    favourite: Boolean(it.product?.favourite),
                                    status: "ACTIVE",
                                },
                                quantity: Number(it.quantity || 1),
                            };
                        });
                }
            }
        } catch (_) {}
        return [];
    });

    const products = useMemo(() => {
        const raw = productsResponse?.data || [];
        return raw.map((p) => ({
            id: p.id,
            name: p.name,
            category: p.category?.label || "General",
            type: "Produce",
            pack: p.pack || "1 Box",
            unit: p.unit || "Kg",
            price: Number(p.price || 0),
            favourite: Boolean(p.favourite),
            status: p.status || "ACTIVE",
        }));
    }, [productsResponse]);

    // Map of product ID / name to current quantity in cart
    const orderQuantities = useMemo(() => {
        const map = new Map<string, number>();
        currentOrder.forEach((item) => {
            if (item.product?.id) {
                map.set(String(item.product.id), item.quantity);
            }
            if (item.product?.name) {
                map.set(item.product.name.toLowerCase(), item.quantity);
            }
        });
        return map;
    }, [currentOrder]);

    const filteredProducts = useMemo(() => {
        return products.filter((product: any) => {
            const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
            return matchesSearch;
        });
    }, [products, search]);

    // Handle increasing from left-side product cards
    const handleProductIncrease = (product: any) => {
        setCurrentOrder((prev: any[]) => {
            const existingIndex = prev.findIndex(
                (item) =>
                    String(item.product?.id || item.id) === String(product.id) ||
                    item.product?.name?.toLowerCase() === product.name?.toLowerCase()
            );

            let next: any[];
            if (existingIndex > -1) {
                next = prev.map((item, idx) =>
                    idx === existingIndex
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                next = [
                    ...prev,
                    {
                        id: String(product.id),
                        product: {
                            id: String(product.id),
                            name: product.name,
                            category: product.category || "General",
                            type: product.type || "Produce",
                            pack: product.pack || "1 Box",
                            unit: product.unit || "Unit",
                            favourite: Boolean(product.favourite),
                            price: product.price ?? 10,
                            status: "ACTIVE",
                        },
                        quantity: 1,
                    },
                ];
            }
            saveCartToStorage(next);
            return next;
        });
    };

    // Handle decreasing from left-side product cards
    const handleProductDecrease = (product: any) => {
        setCurrentOrder((prev: any[]) => {
            const existingIndex = prev.findIndex(
                (item) =>
                    String(item.product?.id || item.id) === String(product.id) ||
                    item.product?.name?.toLowerCase() === product.name?.toLowerCase()
            );

            if (existingIndex === -1) return prev;

            const currentQty = prev[existingIndex].quantity;
            let next: any[];
            if (currentQty <= 1) {
                next = prev.filter((_, idx) => idx !== existingIndex);
            } else {
                next = prev.map((item, idx) =>
                    idx === existingIndex
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
            }
            saveCartToStorage(next);
            return next;
        });
    };

    // Handle increasing from right-side Current Order list
    const handleIncrease = (id: string) => {
        setCurrentOrder((prev: any[]) => {
            const next = prev.map((item) =>
                String(item.product?.id || item.id) === String(id)
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
            saveCartToStorage(next);
            return next;
        });
    };

    // Handle decreasing from right-side Current Order list
    const handleDecrease = (id: string) => {
        setCurrentOrder((prev: any[]) => {
            const next = prev
                .map((item) =>
                    String(item.product?.id || item.id) === String(id)
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0);
            saveCartToStorage(next);
            return next;
        });
    };

    // Handle removing item completely from cart
    const handleRemoveItem = (id: string) => {
        setCurrentOrder((prev: any[]) => {
            const next = prev.filter(
                (item) => String(item.product?.id || item.id) !== String(id)
            );
            saveCartToStorage(next);
            return next;
        });
    };

    const handleClearCart = () => {
        setCurrentOrder([]);
        try {
            sessionStorage.removeItem("venue_active_cart");
        } catch (_) {}
        toast.success("Cart cleared");
    };

    const handleFavourite = async (productId: string) => {
        try {
            const res = await toggleProductFavouriteMutation(productId).unwrap();
            toast.success(res.message || "Favourites updated");
        } catch (err: any) {
            showErrorToast(err, "Failed to update favourite");
        }
    };

    const handleCompare = () => {
        saveCartToStorage(currentOrder);
        navigate("/dashboard/venue/compare-supplier");
    };

    const cartTotals = useMemo(() => {
        // Distinct product count (e.g. 4 distinct items in basket, not 4x10 = 40)
        const distinctItemsCount = currentOrder.filter(
            (it) => Number(it.quantity) > 0
        ).length;
        const totalUnitsCount = currentOrder.reduce((acc, it) => acc + (Number(it.quantity) || 0), 0);
        const total = currentOrder.reduce((acc, it) => {
            const price = Number(it.product?.price || it.unitPrice || 0);
            return acc + price * (Number(it.quantity) || 0);
        }, 0);
        return { count: distinctItemsCount, totalUnitsCount, total };
    }, [currentOrder]);

    return (
        <div className="space-y-4 sm:space-y-6 font-cormorant text-left pb-28 md:pb-8">
            <WelcomeHeader
                userName={userFirstName}
            />

            <PageSectionHeader
                title="Create New Order"
                current="Search Products"
                onBack={() => navigate(-1)}
            />

            <OrderStepper current={1} />

            {/* Main content grid: 
                - Tablet & Desktop (md+): Side-by-side 2-column layout with Current Order on right
                - Mobile (<md): Single column layout with product list only, Current Order hidden from page flow
            */}
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_320px] lg:grid-cols-[minmax(0,7fr)_minmax(340px,3fr)] gap-6 items-start">
                <div className="min-w-0">
                    <ProductSection
                        products={filteredProducts}
                        search={search}
                        onSearchChange={setSearch}
                        orderQuantities={orderQuantities}
                        onIncrease={handleProductIncrease}
                        onDecrease={handleProductDecrease}
                        onFavourite={handleFavourite}
                        showCategories={false}
                    />
                </div>

                {/* Desktop & Tablet Sidebar Order: Hidden on mobile (<md), Sticky on tablet/desktop */}
                <div className="hidden md:block md:sticky md:top-6">
                    <CurrentOrder
                        items={currentOrder}
                        onIncrease={handleIncrease}
                        onDecrease={handleDecrease}
                        onClear={handleClearCart}
                        onCompare={handleCompare}
                    />
                </div>
            </div>

            {/* Mobile Fixed Basket Bar (Visible on mobile when items are selected) */}
            <MobileBasketBar
                totalCount={cartTotals.count}
                totalPrice={cartTotals.total}
                onOpenBasket={() => setIsBasketDrawerOpen(true)}
            />

            {/* Mobile Slide-up Basket Drawer (Panel showing current order with quantities, edit & compare) */}
            <MobileBasketDrawer
                isOpen={isBasketDrawerOpen}
                onClose={() => setIsBasketDrawerOpen(false)}
                items={currentOrder}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                onRemoveItem={handleRemoveItem}
                onCompare={handleCompare}
                totalCount={cartTotals.count}
                totalPrice={cartTotals.total}
            />
        </div>
    );
};

export default StartSearch;

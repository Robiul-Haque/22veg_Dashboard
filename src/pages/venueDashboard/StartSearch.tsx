import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";

import ProductSection from "../../components/venueDashboard/CreateOrder/SearchProduct/ProductSection";
import CurrentOrder from "../../components/venueDashboard/CreateOrder/SearchProduct/CurrentOrder";

import { useAppSelector } from "../../redux/hook";
import { useGetVenueProductsQuery, useGetCategoriesQuery } from "../../redux/features/product/productApi";

export const StartSearch: React.FC = () => {
    const navigate = useNavigate();

    const user = useAppSelector((state) => state.auth.user);
    const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

    const { data: productsResponse, isLoading: isLoadingProducts } = useGetVenueProductsQuery({ limit: 100 });
    const { data: categoriesResponse } = useGetCategoriesQuery();
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    // ---------------- Current Order ----------------
    const [currentOrder, setCurrentOrder] = useState<any[]>(() => {
        try {
            const saved = sessionStorage.getItem("venue_active_cart");
            if (saved) return JSON.parse(saved);
        } catch (_) {}
        return [];
    });
    const [favouriteIds, setFavouriteIds] = useState<Set<string>>(new Set());

    const categoryTabs = useMemo(() => {
        const raw = categoriesResponse?.data || [];
        const labels = raw.map((c: any) => c.label);
        return ["All", ...(labels.length > 0 ? labels : ["Vegetables", "Fruits", "Herbs & Salads", "Potatoes & Roots", "Mushrooms"])];
    }, [categoriesResponse]);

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
            favourite: favouriteIds.has(p.id) || Boolean(p.favourite),
            status: p.status || "ACTIVE",
        }));
    }, [productsResponse, favouriteIds]);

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
            const matchesCategory =
                selectedCategory === "All" ||
                product.category.toLowerCase() === selectedCategory.toLowerCase();
            return matchesSearch && matchesCategory;
        });
    }, [products, search, selectedCategory]);

    // Handle increasing from left-side product cards
    const handleProductIncrease = (product: any) => {
        setCurrentOrder((prev: any[]) => {
            const existingIndex = prev.findIndex(
                (item) =>
                    String(item.product?.id) === String(product.id) ||
                    item.product?.name?.toLowerCase() === product.name?.toLowerCase()
            );

            if (existingIndex > -1) {
                return prev.map((item, idx) =>
                    idx === existingIndex
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [
                    ...prev,
                    {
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
        });
    };

    // Handle decreasing from left-side product cards
    const handleProductDecrease = (product: any) => {
        setCurrentOrder((prev: any[]) => {
            const existingIndex = prev.findIndex(
                (item) =>
                    String(item.product?.id) === String(product.id) ||
                    item.product?.name?.toLowerCase() === product.name?.toLowerCase()
            );

            if (existingIndex === -1) return prev;

            const currentQty = prev[existingIndex].quantity;
            if (currentQty <= 1) {
                return prev.filter((_, idx) => idx !== existingIndex);
            }

            return prev.map((item, idx) =>
                idx === existingIndex
                    ? { ...item, quantity: item.quantity - 1 }
                    : item
            );
        });
    };

    // Handle increasing from right-side Current Order list
    const handleIncrease = (id: string) => {
        setCurrentOrder((prev: any[]) =>
            prev.map((item) =>
                String(item.product?.id) === String(id)
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    // Handle decreasing from right-side Current Order list
    const handleDecrease = (id: string) => {
        setCurrentOrder((prev: any[]) =>
            prev
                .map((item) =>
                    String(item.product?.id) === String(id)
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const handleFavourite = (productId: string) => {
        setFavouriteIds((prev) => {
            const next = new Set(prev);
            if (next.has(productId)) next.delete(productId);
            else next.add(productId);
            return next;
        });
    };

    const handleCompare = () => {
        try {
            sessionStorage.setItem("venue_active_cart", JSON.stringify(currentOrder));
        } catch (_) {}
        navigate("/dashboard/venue/compare-supplier");
    };

    return (
        <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
            <WelcomeHeader
                userName={userFirstName}
            />

            <PageSectionHeader
                title="Create New Order"
                current="Search Products"
                onBack={() => navigate(-1)}
            />

            <OrderStepper current={1} />

            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,7fr)_minmax(340px,3fr)] gap-6 items-start">
                <div className="min-w-0">
                    <ProductSection
                        loading={isLoadingProducts}
                        products={filteredProducts}
                        categories={categoryTabs}
                        category={selectedCategory}
                        onCategoryChange={setSelectedCategory}
                        search={search}
                        onSearchChange={setSearch}
                        orderQuantities={orderQuantities}
                        onIncrease={handleProductIncrease}
                        onDecrease={handleProductDecrease}
                        onFavourite={handleFavourite}
                        showCategories={true}
                    />
                </div>

                <div className="xl:sticky xl:top-6">
                    <CurrentOrder
                        items={currentOrder}
                        onIncrease={handleIncrease}
                        onDecrease={handleDecrease}
                        onCompare={handleCompare}
                    />
                </div>
            </div>
        </div>
    );
};

export default StartSearch;
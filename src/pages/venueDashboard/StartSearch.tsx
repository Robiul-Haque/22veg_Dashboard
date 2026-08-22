import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";

import ProductSection from "../../components/venueDashboard/CreateOrder/SearchProduct/ProductSection";
import CurrentOrder from "../../components/venueDashboard/CreateOrder/SearchProduct/CurrentOrder";

import { mockDataProducts } from "../../data/mockDataProducts";
import { mockCurrentOrder } from "../../data/mockCurrentOrder";

export const StartSearch: React.FC = () => {
    const navigate = useNavigate();

    const [products, setProducts] = useState<any[]>([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    // ---------------- Current Order ----------------
    const [currentOrder, setCurrentOrder] = useState<any[]>([]);

    useEffect(() => {
        setProducts(mockDataProducts);
        setCurrentOrder(mockCurrentOrder);
    }, []);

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

    const categories = useMemo(() => {
        const unique = Array.from(new Set(mockDataProducts.map((p: any) => p.category))).filter(Boolean);
        return [
            { id: "All", label: "All" },
            ...unique.map((cat) => ({ id: cat, label: cat })),
        ];
    }, []);

    const filteredProducts = useMemo(() => {
        return products.filter((product: any) => {
            const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = category === "All" || product.category === category;
            return matchesSearch && matchesCategory;
        });
    }, [products, search, category]);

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
        setProducts((prev) =>
            prev.map((p) =>
                String(p.id) === String(productId)
                    ? { ...p, favourite: !p.favourite }
                    : p
            )
        );
    };

    const handleCompare = () => {
        navigate("/dashboard/venue/compare-supplier");
    };

    return (
        <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
            <WelcomeHeader
                userName="Sarah"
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
                        products={filteredProducts}
                        categories={categories}
                        category={category}
                        onCategoryChange={setCategory}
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
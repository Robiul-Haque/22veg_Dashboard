import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
// import axios from "axios";

import PageSectionHeader from "../../components/ui/PageSectionHeader";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import OrderStepper from "../../components/ui/OrderStepper";

import ProductSection from "../../components/venueDashboard/CreateOrder/SearchProduct/ProductSection";
import CurrentOrder from "../../components/venueDashboard/CreateOrder/SearchProduct/CurrentOrder";

import { mockDataProducts } from "../../data/mockDataProducts";
import { mockCurrentOrder } from "../../data/mockCurrentOrder";

export const StartSearch: React.FC = () => {
    const navigate = useNavigate();

    // ---------------- Products ----------------

    const [products, setProducts] = useState<any[]>([]);
    const [productsLoading, setProductsLoading] = useState(false);
    // const [productsError, setProductsError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    useEffect(() => {
        // Mock
        setProducts(mockDataProducts);

        // ================= API =================
        /*
        const fetchProducts = async () => {
            try {
                setProductsLoading(true);
                // setProductsError("");

                const { data } = await axios.get("/api/products", {
                    params: {
                        search,
                        category: category === "All" ? undefined : category,
                    },
                });

                setProducts(data.data);
            } catch (error: any) {
                // setProductsError(error.message);
            } finally {
                setProductsLoading(false);
            }
        };

        fetchProducts();
        */
    }, []);

    const categories = useMemo(() => {
        return [
            "All",
            ...new Set(products.map((item: any) => item.category)),
        ];
    }, [products]);

    const filteredProducts = useMemo(() => {
        return products.filter((product: any) => {
            const matchCategory =
                category === "All" || product.category === category;

            const matchSearch = product.name
                .toLowerCase()
                .includes(search.toLowerCase());

            return matchCategory && matchSearch;
        });
    }, [products, search, category]);

    // ---------------- Current Order ----------------

    const [currentOrder, setCurrentOrder] = useState<any[]>([]);
    const [orderLoading, setOrderLoading] = useState(false);
    // const [orderError, setOrderError] = useState("");

    useEffect(() => {
        // Mock
        setCurrentOrder(mockCurrentOrder);

        // ================= API =================
        /*
        const fetchCurrentOrder = async () => {
            try {
                setOrderLoading(true);
                // setOrderError("");

                const { data } = await axios.get("/api/current-order");

                setCurrentOrder(data.data);
            } catch (error: any) {
                // setOrderError(error.message);
            } finally {
                setOrderLoading(false);
            }
        };

        fetchCurrentOrder();
        */
    }, []);

    const handleIncrease = (id: string) => {
        setCurrentOrder((prev: any[]) =>
            prev.map((item) =>
                item.product.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );

        // ================= API =================
        /*
        axios.patch(`/api/current-order/${id}/increase`);
        */
    };

    const handleDecrease = (id: string) => {
        setCurrentOrder((prev: any[]) =>
            prev
                .map((item) =>
                    item.product.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );

        // ================= API =================
        /*
        axios.patch(`/api/current-order/${id}/decrease`);
        */
    };

    const handleCompare = () => {
        navigate("/dashboard/venue/compare-suppliers");
    };

    return (
        <div className="space-y-8 font-cormorant">
            <WelcomeHeader
                userName="Sarah"
                onCreateOrder={() => {}}
                onNotification={() => {}}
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
                        search={search}
                        onSearchChange={setSearch}
                        category={category}
                        onCategoryChange={setCategory}
                        // loading={productsLoading}
                    />
                </div>

                <div className="xl:sticky xl:top-6">
                    <CurrentOrder
                        items={currentOrder}
                        onIncrease={handleIncrease}
                        onDecrease={handleDecrease}
                        onCompare={handleCompare}
                        // loading={orderLoading}
                    />
                </div>
            </div>
        </div>
    );
};
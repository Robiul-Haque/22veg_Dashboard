import { useMemo, useState } from "react";
import type { SelectedProduct } from "../types/createOrder";
import { useGetVenueProductsQuery } from "../redux/features/product/productApi";

export const useCreateOrder = () => {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [selected, setSelected] = useState<SelectedProduct[]>([]);

    const { data: response, isLoading } = useGetVenueProductsQuery();

    const products = useMemo(() => {
        const raw = response?.data || [];
        let data = raw.map((p) => ({
            id: p.id,
            name: p.name,
            category: p.category?.label || "General",
            type: "Produce",
            pack: p.pack || "1 Box",
            unit: p.unit || "Kg",
            price: Number(p.price || 0),
            favourite: Boolean(p.favourite),
        }));

        if (category !== "all") {
            data = data.filter(
                (item) => item.category.toLowerCase() === category.toLowerCase()
            );
        }

        if (search) {
            data = data.filter((item) =>
                item.name.toLowerCase().includes(search.toLowerCase())
            );
        }

        return data;
    }, [response, category, search]);

    const updateQuantity = (
        productId: string,
        variantId: string,
        quantity: number
    ) => {
        setSelected((prev) => {
            const exist = prev.find(
                (item) =>
                    item.productId === productId &&
                    item.variantId === variantId
            );

            if (!exist) {
                return [
                    ...prev,
                    {
                        productId,
                        variantId,
                        quantity,
                    },
                ];
            }

            return prev.map((item) =>
                item.productId === productId &&
                    item.variantId === variantId
                    ? {
                        ...item,
                        quantity,
                    }
                    : item
            );
        });
    };

    return {
        products,
        search,
        setSearch,
        category,
        setCategory,
        selected,
        updateQuantity,
        isLoading,
    };
};

export default useCreateOrder;
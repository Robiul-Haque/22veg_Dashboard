// hooks/useCreateOrder.ts

import { useMemo, useState } from "react";

import { mockProducts } from "../data/mockProducts";

import type {
    SelectedProduct,
} from "../types/createOrder";

export const useCreateOrder = () => {
    const [search, setSearch] = useState("");

    const [category, setCategory] =
        useState("all");

    const [selected, setSelected] =
        useState<SelectedProduct[]>([]);

    const products = useMemo(() => {
        let data = [...mockProducts];

        if (category !== "all") {
            data = data.filter(
                (item) => item.category === category
            );
        }

        if (search) {
            data = data.filter((item) =>
                item.name
                    .toLowerCase()
                    .includes(search.toLowerCase())
            );
        }

        return data;
    }, [category, search]);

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
    };
};
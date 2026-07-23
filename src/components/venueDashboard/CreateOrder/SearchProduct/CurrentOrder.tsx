import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBasket } from "lucide-react";

import Button from "../../../ui/Button";
import Card from "../../../ui/Card";
import IconButton from "../../../ui/IconButton";

import { mockCurrentOrder } from "../../../../data/mockCurrentOrder";
import { ui } from "../../../../constants/ui";
import { useNavigate } from "react-router-dom";

export interface CurrentOrderItem {
    product: {
        id: string;
        name: string;
        unit: string;
        price?: number;
    };
    quantity: number;
}

interface Props {
    items?: CurrentOrderItem[];

    onIncrease?: (id: string) => void;
    onDecrease?: (id: string) => void;
    onCompare?: () => void;
}

export default function CurrentOrder({
    items,
    onIncrease,
    onDecrease,
    onCompare,
}: Props) {
    const [localOrders, setLocalOrders] = useState<CurrentOrderItem[]>([]);

    const controlled = !!items;

    const navigate = useNavigate()

    onCompare = () => {
        navigate("/dashboard/venue/compare-suppliers");
    };

    useEffect(() => {
        if (!controlled) {
            setLocalOrders(mockCurrentOrder);
        }
    }, [controlled]);

    const orders = controlled ? items : localOrders;

    const handleIncrease = (id: string) => {
        if (onIncrease) {
            onIncrease(id);
            return;
        }

        setLocalOrders((prev) =>
            prev.map((item) =>
                item.product.id === id
                    ? {
                        ...item,
                        quantity: item.quantity + 1,
                    }
                    : item
            )
        );
    };

    const handleDecrease = (id: string) => {
        if (onDecrease) {
            onDecrease(id);
            return;
        }

        setLocalOrders((prev) =>
            prev
                .map((item) =>
                    item.product.id === id
                        ? {
                            ...item,
                            quantity: item.quantity - 1,
                        }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    return (
        <Card className="flex w-full flex-col gap-6 rounded-3xl p-4 lg:p-6">
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className={ui.sectionIcon}>
                    <ShoppingBasket className="size-5 text-primary" />
                </div>

                <h2 className={ui.sectionTitle}>
                    Current Order
                </h2>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-2xl border border-[#ECECEC]">
                <div className="min-w-[280px]">
                    <div className="grid grid-cols-[2fr_1fr_1.4fr] bg-[#F7F7F7]">
                        <div className="p-4 text-sm font-semibold">
                            Product
                        </div>

                        <div className="p-4 text-center text-sm font-semibold">
                            Unit
                        </div>

                        <div className="p-4 text-center text-sm font-semibold">
                            Quantity
                        </div>
                    </div>

                    {orders.length === 0 ? (
                        <div className="py-10 text-center text-sm text-gray-500">
                            No products selected.
                        </div>
                    ) : (
                        orders.map((item) => (
                            <div
                                key={item.product.id}
                                className="grid grid-cols-[2fr_1fr_1.4fr] border-t border-[#ECECEC]"
                            >
                                <div className="flex items-center px-4 py-4 text-sm">
                                    {item.product.name}
                                </div>

                                <div className="flex items-center justify-center text-sm">
                                    {item.product.unit}
                                </div>

                                <div className="flex items-center justify-center gap-2 py-3">
                                    <IconButton
                                        aria-label="Decrease quantity"
                                        size="sm"
                                        variant="default"
                                        onClick={() =>
                                            handleDecrease(item.product.id)
                                        }
                                    >
                                        <Minus size={14} />
                                    </IconButton>

                                    <span className="min-w-6 text-center text-sm font-semibold">
                                        {item.quantity}
                                    </span>

                                    <IconButton
                                        aria-label="Increase quantity"
                                        size="sm"
                                        variant="default"
                                        onClick={() =>
                                            handleIncrease(item.product.id)
                                        }
                                    >
                                        <Plus size={14} />
                                    </IconButton>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            <Button
                className="w-full"
                disabled={orders.length === 0}
                onClick={(onCompare)}
            >
                Compare Suppliers
            </Button>
        </Card>
    );
}
import { Minus, Plus, ShoppingBasket, Trash2 } from "lucide-react";

import Button from "../../../ui/Button";
import Card from "../../../ui/Card";
import IconButton from "../../../ui/IconButton";

import { ui } from "../../../../constants/ui";

interface Props {
    items: any[];
    onIncrease: (id: string) => void;
    onDecrease: (id: string) => void;
    onCompare: () => void;
    onClear?: () => void;
}

export default function CurrentOrder({
    items,
    onIncrease,
    onDecrease,
    onCompare,
    onClear,
}: Props) {
    // Filter and sanitize valid items
    const validItems = (items || []).filter((item: any) => {
        if (!item || typeof item !== "object") return false;
        const name =
            (typeof item.product === "object" && item.product?.name) ||
            (typeof item.product === "string" && item.product.trim()) ||
            item.name;
        return Boolean(name) && Number(item.quantity) > 0;
    });

    return (
        <Card className="flex w-full flex-col gap-6 rounded-3xl p-4 lg:p-6 font-cormorant text-left">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className={ui.sectionIcon}>
                        <ShoppingBasket className="size-5 text-primary" />
                    </div>

                    <h2 className={ui.sectionTitle}>
                        Current Order
                    </h2>
                </div>

                {validItems.length > 0 && onClear && (
                    <button
                        type="button"
                        onClick={onClear}
                        title="Clear Cart"
                        className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 transition cursor-pointer font-medium"
                    >
                        <Trash2 size={14} />
                        Clear
                    </button>
                )}
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#ECECEC]">
                <div className="min-w-[280px]">
                    <div className="grid grid-cols-[2fr_1fr_1.4fr] bg-[#F7F7F7]">
                        <div className="p-4 text-sm font-semibold text-neutral-800">
                            Product
                        </div>

                        <div className="p-4 text-center text-sm font-semibold text-neutral-800">
                            Unit
                        </div>

                        <div className="p-4 text-center text-sm font-semibold text-neutral-800">
                            Quantity
                        </div>
                    </div>

                    {validItems.length === 0 ? (
                        <div className="py-10 text-center text-sm text-gray-500">
                            No products selected.
                        </div>
                    ) : (
                        validItems.map((item: any, idx: number) => {
                            const name =
                                (typeof item.product === "object" && item.product?.name) ||
                                (typeof item.product === "string" && item.product.trim()) ||
                                item.name ||
                                "Produce Item";

                            const unit =
                                (typeof item.product === "object" && (item.product?.unit || item.product?.pack)) ||
                                item.unit ||
                                item.pack ||
                                "Unit";

                            const itemId = String(
                                (typeof item.product === "object" && item.product?.id) ||
                                item.id ||
                                idx
                            );

                            return (
                                <div
                                    key={itemId}
                                    className="grid grid-cols-[2fr_1fr_1.4fr] border-t border-[#ECECEC] items-center"
                                >
                                    <div className="flex items-center px-4 py-4 text-sm font-medium text-neutral-900">
                                        {name}
                                    </div>

                                    <div className="flex items-center justify-center text-sm text-neutral-600">
                                        {unit}
                                    </div>

                                    <div className="flex items-center justify-center gap-2 py-3">
                                        <IconButton
                                            aria-label="Decrease quantity"
                                            size="sm"
                                            variant="default"
                                            onClick={() => onDecrease(itemId)}
                                        >
                                            <Minus size={14} />
                                        </IconButton>

                                        <span className="min-w-6 text-center text-sm font-semibold text-neutral-900">
                                            {item.quantity}
                                        </span>

                                        <IconButton
                                            aria-label="Increase quantity"
                                            size="sm"
                                            variant="default"
                                            onClick={() => onIncrease(itemId)}
                                        >
                                            <Plus size={14} />
                                        </IconButton>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            <Button
                className="w-full"
                disabled={validItems.length === 0}
                onClick={onCompare}
            >
                Compare Suppliers
            </Button>
        </Card>
    );
}
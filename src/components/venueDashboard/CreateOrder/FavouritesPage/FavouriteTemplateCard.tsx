import {
    CalendarDays,
    Clock3,
    MoreVertical,
    Package,
    ShoppingCart,
} from "lucide-react";
import { useState } from "react";

interface Props {
    template: any;
}

export default function FavouriteTemplateCard({
    template,
}: Props) {
    const [open, setOpen] = useState(false);
    const [showAllProducts, setShowAllProducts] = useState(false);

    const products = template.products ?? [];

    const visibleProducts = showAllProducts
        ? products
        : products.slice(0, 3);

    return (
        <div className="relative rounded-2xl border border-gray-200 bg-white p-6">

            {/* Header */}
            <div className="flex justify-between">
                <h2 className="text-xl font-bold text-primary">
                    {template.name}
                </h2>

                <button
                    onClick={() => setOpen(!open)}
                    className="rounded-lg p-2 hover:bg-gray-100"
                >
                    <MoreVertical size={20} className="text-primary"/>
                </button>

                {open && (
                    <div className="absolute right-6 top-14 z-20 w-40 overflow-hidden rounded-xl border bg-white shadow-lg">
                        <button
                            className="w-full px-4 py-2 text-left hover:bg-gray-50"
                        >
                            Edit
                        </button>

                        <button
                            className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50"
                        >
                            Delete
                        </button>
                    </div>
                )}
            </div>


            {/* Info */}
            <div className="mt-5 space-y-3 text-sm text-gray-600">

                <div className="flex items-center gap-2">
                    <Package size={16} className="text-primary" />
                    Products: {template.productCount ?? products.length}
                </div>

                <div className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-primary" />
                    Created: {template.createdAt ?? "-"}
                </div>

                <div className="flex items-center gap-2">
                    <Clock3 size={16} className="text-primary" />
                    Last Used: {template.lastUsed ?? "-"}
                </div>

            </div>


            {/* Products */}
            <div className="mt-6 rounded-xl bg-gray-50 p-4">

                <div className="space-y-2">

                    {visibleProducts.map(
                        (item: string, index: number) => (
                            <p
                                key={index}
                                className="text-sm text-gray-700"
                            >
                                {item}
                            </p>
                        )
                    )}


                    {products.length > 3 && (
                        <button
                            onClick={() =>
                                setShowAllProducts(!showAllProducts)
                            }
                            className="text-sm font-semibold text-primary hover:font-bold"
                        >
                            {showAllProducts
                                ? "Show Less"
                                : `+ ${products.length - 3} More`
                            }
                        </button>
                    )}

                </div>

            </div>


            {/* Order Button */}
            <button
                className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary font-medium text-white"
            >
                <ShoppingCart size={18} />
                Order Now
            </button>

        </div>
    );
}
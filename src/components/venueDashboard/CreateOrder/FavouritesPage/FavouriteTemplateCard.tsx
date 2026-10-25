import { CalendarDays, Clock3, MoreVertical, Package, ShoppingCart } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface Props {
    template: any;
}

export default function FavouriteTemplateCard({ template }: Props) {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [showAllProducts, setShowAllProducts] = useState(false);

    const rawItems = (template.items && template.items.length > 0)
        ? template.items
        : (template.products ?? []);

    const products: string[] = rawItems.map((item: any) => {
        if (typeof item === "string") return item;
        const unitOrPack = item.pack || item.unit || "Unit";
        const qty = item.quantity ?? 1;
        return `${item.name} - ${unitOrPack} - ${qty}`;
    });

    const visibleProducts = showAllProducts ? products : products.slice(0, 3);

    return (
        <div
            onClick={() => navigate(`/dashboard/venue/order-templates/${template.id}`)}
            className="relative rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:shadow-md cursor-pointer"
        >

            {/* Header */}
            <div className="flex justify-between items-start">
                <h2 className="text-xl font-bold text-[#013220]">
                    {template.name}
                </h2>

                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setOpen(!open);
                    }}
                    className="rounded-lg p-2 hover:bg-gray-100 cursor-pointer"
                >
                    <MoreVertical size={20} className="text-[#013220]" />
                </button>

                {open && (
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="absolute right-6 top-14 z-20 w-40 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-lg font-cormorant text-base"
                    >
                        <button
                            onClick={() => {
                                setOpen(false);
                                navigate(`/dashboard/venue/order-templates/edit/${template.id}`);
                            }}
                            className="w-full px-4 py-2 text-left hover:bg-gray-50 cursor-pointer"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => {
                                setOpen(false);
                                navigate(`/dashboard/venue/order-templates/${template.id}`);
                            }}
                            className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                            Delete
                        </button>
                    </div>
                )}
            </div>


            {/* Info */}
            <div className="mt-5 space-y-3 text-sm text-gray-600">

                <div className="flex items-center gap-2">
                    <Package size={16} className="text-[#013220]" />
                    Products: {template.productCount ?? products.length}
                </div>

                <div className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-[#013220]" />
                    Created: {template.createdAt ?? "-"}
                </div>

                <div className="flex items-center gap-2">
                    <Clock3 size={16} className="text-[#013220]" />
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
                                className="text-sm text-gray-700 font-medium"
                            >
                                {item}
                            </p>
                        )
                    )}


                    {products.length > 3 && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setShowAllProducts(!showAllProducts);
                            }}
                            className="text-sm font-semibold text-[#013220] hover:underline cursor-pointer"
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
            <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 450, damping: 18 }}
                onClick={(e) => {
                    e.stopPropagation();
                    try {
                        const itemsToOrder = (template.items || []).map((it: any, idx: number) => ({
                            id: it.id || String(idx + 1),
                            product: {
                                id: it.id || String(idx + 1),
                                name: it.name,
                                unit: it.pack || it.unit || "1 Box",
                                price: 4.5,
                            },
                            name: it.name,
                            unit: it.pack || it.unit || "1 Box",
                            quantity: it.quantity || 1,
                        }));
                        sessionStorage.setItem("venue_active_cart", JSON.stringify(itemsToOrder));
                    } catch (_) {}
                    navigate("/dashboard/venue/confirm");
                }}
                className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#013220] font-cormorant text-sm font-semibold text-white shadow-xs hover:bg-[#002214] transition cursor-pointer"
            >
                <ShoppingCart size={18} />
                Order Now
            </motion.button>

        </div>
    );
}
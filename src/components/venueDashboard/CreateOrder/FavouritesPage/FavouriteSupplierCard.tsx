import { Check, Star } from "lucide-react";

interface Props {
    supplier?: any;
}

export default function FavouriteSupplierCard({ supplier }: Props) {
    if (!supplier) return null;

    return (
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                        <img
                            src={
                                supplier?.logo ||
                                "https://placehold.co/80x80?text=Logo"
                            }
                            alt={supplier?.name || "Supplier"}
                            className="h-full w-full object-cover"
                        />
                    </div>

                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                            {supplier?.name || "Unknown Supplier"}
                        </h3>

                        <div className="mt-1 flex items-center gap-1 text-sm text-gray-600">
                            <Star
                                size={16}
                                className="fill-primary text-primary"
                            />

                            <span>{supplier?.rating ?? "-"}</span>
                        </div>
                    </div>
                </div>

                <div className="rounded-lg p-2">
                    <Check
                        size={20}
                        className="text-primary"
                    />
                </div>
            </div>
        </div>
    );
}
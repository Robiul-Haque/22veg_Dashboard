import FavouriteSupplierCard from "./FavouriteSupplierCard";

interface Props {
    suppliers: any[] | null;
}

export default function FavouriteSuppliers({
    suppliers,
}: Props) {
    if (!suppliers || suppliers.length === 0) {
        return (
            <div className="flex h-56 items-center justify-center rounded-2xl border border-dashed border-zinc-200">
                <p className="text-neutral-500">
                    No favourite suppliers found.
                </p>
            </div>
        );
    }
    return (
        <div className="space-y-8 rounded-3xl bg-white p-6">

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {suppliers.map((supplier: any) => (
                    <FavouriteSupplierCard
                        key={supplier.id}
                        supplier={supplier}
                    />
                ))}
            </div>
        </div>
    );
}
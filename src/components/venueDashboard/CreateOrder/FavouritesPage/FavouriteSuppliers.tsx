import FavouriteSupplierCard from "./FavouriteSupplierCard";

interface Props {
  suppliers: any[] | null;
  onRemoveSupplier?: (id: number | string) => void;
  onToggleSupplier?: (id: number | string, currentStatus?: boolean) => void;
}

export default function FavouriteSuppliers({
  suppliers = [],
  onRemoveSupplier,
  onToggleSupplier,
}: Props) {
  if (!suppliers || suppliers.length === 0) {
    return (
      <div className="flex h-56 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-zinc-200 bg-white p-6">
        <p className="font-cormorant text-base text-neutral-500">
          No favourite suppliers found. Use search above to find suppliers across the network.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-3xl bg-white p-6 border border-[#F4F4F4] shadow-xs">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <p className="text-xs sm:text-sm font-medium text-gray-500">
          Each venue can have a maximum of 2 favourite suppliers.
        </p>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
          {suppliers.length}/2 Favourites
        </span>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {suppliers.map((supplier: any) => (
          <FavouriteSupplierCard
            key={supplier.id}
            supplier={supplier}
            onRemove={onRemoveSupplier}
            onToggleFavourite={onToggleSupplier}
          />
        ))}
      </div>
    </div>
  );
}
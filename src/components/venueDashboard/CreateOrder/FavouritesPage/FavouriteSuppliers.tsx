import FavouriteSupplierCard from "./FavouriteSupplierCard";

interface Props {
  suppliers: any[] | null;
  onRemoveSupplier?: (id: number | string) => void;
}

export default function FavouriteSuppliers({
  suppliers,
  onRemoveSupplier,
}: Props) {
  if (!suppliers || suppliers.length === 0) {
    return (
      <div className="flex h-56 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-zinc-200 bg-white p-6">
        <p className="font-cormorant text-base text-neutral-500">
          No favourite suppliers found.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 rounded-3xl bg-white p-6 border border-[#F4F4F4] shadow-xs">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {suppliers.map((supplier: any) => (
          <FavouriteSupplierCard
            key={supplier.id}
            supplier={supplier}
            onRemove={onRemoveSupplier}
          />
        ))}
      </div>
    </div>
  );
}
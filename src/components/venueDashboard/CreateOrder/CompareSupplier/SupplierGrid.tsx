import SupplierCard from "./SupplierCard";


export default function SupplierGrid({ suppliers }: any) {
  if (!suppliers || suppliers.length === 0) {
    return (
      <div className="py-20 text-center text-gray-500">
        No suppliers found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
      {suppliers.map((supplier:any) => (
        <SupplierCard
          key={supplier.id}
          supplier={supplier}
        />
      ))}
    </div>
  );
}
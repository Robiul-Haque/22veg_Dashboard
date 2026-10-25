import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: any[];
  orderQuantities?: Map<string, number> | Record<string, number>;
  onIncrease?: (product: any) => void;
  onDecrease?: (product: any) => void;
  onFavourite?: (productId: string) => void;
}

export default function ProductGrid({
  products,
  orderQuantities,
  onIncrease,
  onDecrease,
  onFavourite,
}: ProductGridProps) {
  const getQty = (product: any): number => {
    if (!orderQuantities) return 0;
    if (orderQuantities instanceof Map) {
      return (
        orderQuantities.get(String(product.id)) ??
        orderQuantities.get(product.name?.toLowerCase()) ??
        0
      );
    }
    return (
      orderQuantities[product.id] ??
      orderQuantities[product.name?.toLowerCase()] ??
      0
    );
  };

  if (products.length === 0) {
    return (
      <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 p-8 text-center font-cormorant">
        <h3 className="font-cormorant text-xl font-semibold text-neutral-800">
          No products found
        </h3>
        <p className="mt-1 font-cormorant text-base text-neutral-500">
          No products match your current view. Click the heart icon on any product in Search Products to add it to favourites.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
      {products.map((product: any) => (
        <ProductCard
          key={product.id}
          product={product}
          quantity={getQty(product)}
          onIncrease={() => onIncrease?.(product)}
          onDecrease={() => onDecrease?.(product)}
          onFavourite={() => onFavourite?.(product.id)}
        />
      ))}
    </div>
  );
}
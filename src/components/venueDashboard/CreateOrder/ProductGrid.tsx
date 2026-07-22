// components/venueDashboard/createOrder/ProductGrid.tsx

import { useMemo, useState } from "react";

import type { Product } from "../../../types/createOrder";

import ProductCard from "./ProductCard";
import SearchInput from "../../ui/SearchInput";
import FilterTabs from "./FilterTabs";

interface Props {
  products: Product[];

  onAdd: (
    productId: string,
    variantId: string,
    quantity: number
  ) => void;
}

const ProductGrid = ({
  products,
  onAdd,
}: Props) => {
  const [search, setSearch] = useState("");

  const onSearch = (value: string) => {
    setSearch(value);
  };

  const [variants, setVariants] =
    useState<Record<string, string>>({});

  const [quantities, setQuantities] =
    useState<Record<string, number>>({});

  const selectedVariants = useMemo(() => {
    const result: Record<string, string> = {};

    products.forEach((product) => {
      result[product.id] =
        variants[product.id] ??
        product.variants[0].id;
    });

    return result;
  }, [products, variants]);

  const updateQuantity = (
    id: string,
    quantity: number
  ) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, quantity),
    }));
  };
  const tabs = [
    { id: "all", label: "All" },
    { id: "roots", label: "Roots" },
    { id: "leafy", label: "Leafy" },
    { id: "herbs", label: "Herbs" },
    { id: "fruits", label: "Fruits" },
    { id: "exotic", label: "Exotic" },
    { id: "salads", label: "Salads" }
  ];

  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="space-y-8">
      <SearchInput
        value={search}
        onChange={onSearch}
        placeholder="Search Products..."
        className="w-full"
      />

      <FilterTabs
        tabs={tabs}
        value={activeTab}
        onChange={setActiveTab}
      />

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {products.map((product) => {
          const variantId =
            selectedVariants[product.id];

          const quantity =
            quantities[product.id] ?? 0;

          return (
            <ProductCard
              key={product.id}
              product={product}
              selectedVariant={variantId}
              quantity={quantity}
              onVariantChange={(id) =>
                setVariants((prev) => ({
                  ...prev,
                  [product.id]: id,
                }))
              }
              onIncrease={() =>
                updateQuantity(
                  product.id,
                  quantity + 1
                )
              }
              onDecrease={() =>
                updateQuantity(
                  product.id,
                  quantity - 1
                )
              }
              onAdd={() =>
                onAdd(
                  product.id,
                  variantId,
                  quantity
                )
              }
            />
          );
        })}
      </div>
    </div>
  );
};

export default ProductGrid;
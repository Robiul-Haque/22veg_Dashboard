// ProductSection.tsx
import { useMemo, useState } from "react";
import { mockDataProducts } from "../../../../data/mockDataProducts";
import SearchInput from "../../../ui/SearchInput";
import FilterTabs from "../../../ui/FilterTabs";
import ProductGrid from "../../../ui/ProductGrid";


export default function ProductSection() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const categories = useMemo(
        () => [
            "All",
            ...new Set(mockDataProducts.map((item) => item.category)),
        ],
        []
    );

    const products = useMemo(() => {
        return mockDataProducts.filter((product) => {
            const matchCategory =
                category === "All" || product.category === category;

            const matchSearch = product.name
                .toLowerCase()
                .includes(search.toLowerCase());

            return matchCategory && matchSearch;
        });
    }, [search, category]);

    return (
        <div className="space-y-6">
            <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search Products..."
                className="w-full"
            />

            <FilterTabs
                tabs={categories}
                value={category}
                onChange={setCategory}
            />

            <ProductGrid products={products} />
        </div>
    );
}
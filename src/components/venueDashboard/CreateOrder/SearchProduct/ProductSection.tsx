import SearchInput from "../../../ui/SearchInput";
import Tabs from "../../../ui/Tabs";
import ProductGrid from "../../../ui/ProductGrid";
import Loading from "../../../ui/Loading";



export default function ProductSection({
    loading = false,
    products,
    categories,
    search,
    onSearchChange,
    category,
    onCategoryChange,
    showCategories = true,
}: any) {
    if (loading) {
        return <Loading />;
    }
    return (
        <div className="space-y-6">
            <SearchInput
                value={search}
                onChange={onSearchChange}
                placeholder="Search Products..."
                className="w-full"
            />

            {showCategories && (
                <Tabs
                    tabs={categories}
                    activeTab={category}
                    onChange={onCategoryChange}
                />
            )}

            <ProductGrid products={products} />
        </div>
    );
}
import { useState, useMemo } from "react";
import { Search } from "lucide-react";

import SupplierGrid from "./SupplierGrid";
import Tabs from "../../../ui/Tabs";

import { useGetFavouritesQuery } from "../../../../redux/features/favourite/favouriteApi";
import { useGetVenueProductsQuery } from "../../../../redux/features/product/productApi";

const SUPPLIER_TABS = ["All", "Best Value", "Second Best Value", "Best Reviews"];

export default function CompareSupplierSection() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const { data: favResponse, isLoading } = useGetFavouritesQuery();
  const { data: productsResponse } = useGetVenueProductsQuery();

  const suppliers = useMemo(() => {
    const rawFavs = favResponse?.data || [];
    const rawProducts = productsResponse?.data || [];
    if (rawFavs.length === 0) return [];

    return rawFavs.map((fav, idx) => ({
      id: fav.supplierId || String(idx + 1),
      name: fav.name,
      rating: fav.rating || 9.5,
      reviews: fav.reviews || 0,
      badges: [
        { label: idx === 0 ? "Best Value" : "Highest Rated", color: idx === 0 ? "green" : "cyan" },
      ],
      price: "£65.40",
      deliveryFee: "£5.00",
      minOrder: "£40.00",
      leadTime: "Next day before 7am",
      deliveryWindow: "Morning (06:00 - 09:00)",
      products: rawProducts.map((p) => ({
        name: p.name,
        price: `£${Number(p.price || 0).toFixed(2)}`,
        unit: p.unit || "Kg",
      })),
      summary: {
        productTotal: "£65.40",
        deliveryFee: "£5.00",
        vat: "£14.08",
        grandTotal: "£84.48",
      },
    }));
  }, [favResponse, productsResponse]);

  const filteredSuppliers = useMemo(() => {
    return suppliers.filter((supplier: any) => {
      const matchSearch = search.trim() === "" || supplier.name.toLowerCase().includes(search.toLowerCase());
      if (!matchSearch) return false;

      switch (activeTab) {
        case "All":
          return true;

        case "Best Value":
          return supplier.badges?.some(
            (badge: any) => badge.label === "Best Value"
          );

        case "Second Best Value":
          return supplier.badges?.some(
            (badge: any) => badge.label === "Second Best Value"
          );

        case "Best Reviews":
          return supplier.badges?.some(
            (badge: any) => badge.label === "Highest Rated"
          );

        default:
          return true;
      }
    });
  }, [suppliers, search, activeTab]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          tabs={SUPPLIER_TABS}
          activeTab={activeTab}
          onChange={setActiveTab}
          className="w-full sm:w-auto"
        />

        {/* Search Suppliers */}
        <div className="relative w-full sm:w-72">
          <Search
            size={16}
            strokeWidth={1.7}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
          />

          <input
            type="text"
            placeholder="Search suppliers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm font-medium text-[#1E293B] outline-none transition focus:border-black focus:ring-1 focus:ring-black placeholder:text-[#94A3B8]"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="py-20 text-center text-gray-500 font-cormorant text-base">
          Loading suppliers...
        </div>
      ) : (
        <SupplierGrid suppliers={filteredSuppliers} />
      )}
    </div>
  );
}
import { useState, useMemo } from "react";
import { Search } from "lucide-react";

import SupplierGrid from "./SupplierGrid";
import Tabs from "../../../ui/Tabs";

import { useGetAllSuppliersQuery, useGetFavouritesQuery } from "../../../../redux/features/favourite/favouriteApi";
import { useGetVenueProductsQuery } from "../../../../redux/features/product/productApi";

const SUPPLIER_TABS = ["All", "Best Value", "Second Best Value", "Best Reviews"];

export default function CompareSupplierSection() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const { data: allSuppliersRes, isLoading: isLoadingAll } = useGetAllSuppliersQuery();
  const { data: favResponse, isLoading: isLoadingFavs } = useGetFavouritesQuery();
  const { data: productsResponse } = useGetVenueProductsQuery();

  // Active cart items to compare
  const cartItems = useMemo(() => {
    try {
      const saved = sessionStorage.getItem("venue_active_cart");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          return parsed.filter((it: any) => {
            const name =
              (typeof it.product === "object" && it.product?.name) ||
              (typeof it.product === "string" && it.product.trim()) ||
              it.name;
            return Boolean(name) && Number(it.quantity) > 0;
          });
        }
      }
    } catch (_) {}
    return [];
  }, []);

  const suppliers = useMemo(() => {
    const rawSuppliers = allSuppliersRes?.data || favResponse?.data || [];
    const rawProducts = productsResponse?.data || [];
    if (rawSuppliers.length === 0) return [];

    return rawSuppliers.map((sup: any, idx: number) => {
      // Build product breakdown based on actual cart items
      let totalAmount = 0;
      const breakdownProducts = cartItems.length > 0
        ? cartItems.map((cItem: any, pIdx: number) => {
            const pName =
              (typeof cItem.product === "object" && cItem.product?.name) ||
              (typeof cItem.product === "string" ? cItem.product : "") ||
              cItem.name ||
              "Produce Item";
            const pUnit =
              (typeof cItem.product === "object" && (cItem.product?.unit || cItem.product?.pack)) ||
              cItem.unit ||
              cItem.pack ||
              "1 Box";
            const matchedCatalog = rawProducts.find(
              (p: any) => p.name.toLowerCase() === pName.toLowerCase()
            );
            const unitPriceNum = Number(
              matchedCatalog?.price ||
                (typeof cItem.product === "object" && cItem.product?.price) ||
                cItem.unitPrice ||
                cItem.price ||
                4.5
            );
            const qty = Number(cItem.quantity || 1);
            totalAmount += unitPriceNum * qty;

            return {
              id: String(cItem.id || pIdx + 1),
              name: pName,
              unit: pUnit,
              qty,
              price: `£${unitPriceNum.toFixed(2)}`,
            };
          })
        : rawProducts.slice(0, 5).map((p: any) => {
            const pPrice = Number(p.price || 0);
            totalAmount += pPrice;
            return {
              id: String(p.id),
              name: p.name,
              unit: p.unit || "Kg",
              qty: 1,
              price: `£${pPrice.toFixed(2)}`,
            };
          });

      const deliveryNum = 5.0;
      const vatNum = totalAmount * 0.2;
      const grandTotalNum = totalAmount + deliveryNum + vatNum;

      return {
        id: sup.supplierId || String(idx + 1),
        name: sup.name,
        rating: sup.rating || 9.5,
        reviews: sup.reviews || 0,
        badges: [
          {
            label: idx === 0 ? "Best Value" : idx === 1 ? "Second Best Value" : "Highest Rated",
            color: idx === 0 ? "green" : idx === 1 ? "cyan" : "pink",
          },
        ],
        price: `£${totalAmount.toFixed(2)}`,
        deliveryFee: `£${deliveryNum.toFixed(2)}`,
        minOrder: "£40.00",
        leadTime: "Next day before 7am",
        deliveryWindow: "Morning (06:00 - 09:00)",
        products: breakdownProducts,
        summary: {
          productTotal: `£${totalAmount.toFixed(2)}`,
          deliveryFee: `£${deliveryNum.toFixed(2)}`,
          vat: `£${vatNum.toFixed(2)}`,
          grandTotal: `£${grandTotalNum.toFixed(2)}`,
        },
      };
    });
  }, [allSuppliersRes, favResponse, productsResponse, cartItems]);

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

      {isLoadingAll && isLoadingFavs ? (
        <div className="py-20 text-center text-gray-500 font-cormorant text-base">
          Loading suppliers...
        </div>
      ) : (
        <SupplierGrid suppliers={filteredSuppliers} />
      )}
    </div>
  );
}
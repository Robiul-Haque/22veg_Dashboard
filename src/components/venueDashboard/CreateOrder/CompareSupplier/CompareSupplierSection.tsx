import { useState, useMemo } from "react";
import { Search } from "lucide-react";

import SupplierGrid from "./SupplierGrid";
import Tabs from "../../../ui/Tabs";

import { useGetAllSuppliersQuery, useGetFavouritesQuery } from "../../../../redux/features/favourite/favouriteApi";
import { useGetVenueProductsQuery } from "../../../../redux/features/product/productApi";
import {findBestProductMatch,extractPackWeightKg,isPriceEligible,parsePriceValue} from "../../../../utils/priceHelpers";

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

    // Step 1: Calculate realistic product breakdown, pricing, and eligibility for every supplier
    const calculated = rawSuppliers.map((sup: any, idx: number) => {
      const supplierCatalog = Array.isArray(sup.products) && sup.products.length > 0
        ? sup.products
        : rawProducts.filter((p: any) => String(p.supplierId || p.supplier?.id) === String(sup.id || sup.supplierId));
      
      const effectiveCatalog = supplierCatalog.length > 0 ? supplierCatalog : rawProducts;

      let totalAmount = 0;
      let missingItemsCount = 0;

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
            const qty = Number(cItem.quantity || 1);

            // Intelligent fuzzy / stem matching across candidate products
            const { match: matchedCatalog } = findBestProductMatch(pName, effectiveCatalog);

            let unitPriceNum = 0;
            let isItemValid = false;

            if (matchedCatalog && isPriceEligible(matchedCatalog.price)) {
              unitPriceNum = parsePriceValue(matchedCatalog.price);
              isItemValid = true;

              // Fair pack-size / weight normalization
              // e.g., Venue wants a 5kg box (£8.00) vs Supplier lists a 10kg box (£14.00)
              const cartWeight = extractPackWeightKg(`${pName} ${pUnit}`);
              const matchedWeight = extractPackWeightKg(`${matchedCatalog.name || ""} ${matchedCatalog.unit || ""} ${matchedCatalog.pack || ""}`);
              if (cartWeight !== null && matchedWeight !== null && cartWeight > 0 && matchedWeight > 0 && Math.abs(cartWeight - matchedWeight) > 0.05) {
                unitPriceNum = Math.round(((unitPriceNum / matchedWeight) * cartWeight) * 100) / 100;
              }
            } else if (isPriceEligible(cItem.unitPrice || cItem.price || cItem.product?.price)) {
              // Fallback to base product price if supplier catalog isn't yet segregated
              unitPriceNum = parsePriceValue(cItem.unitPrice || cItem.price || cItem.product?.price);
              isItemValid = true;
            } else {
              missingItemsCount++;
            }

            totalAmount += unitPriceNum * qty;

            return {
              id: String(cItem.id || pIdx + 1),
              name: pName,
              unit: pUnit,
              qty,
              price: isItemValid ? `£${unitPriceNum.toFixed(2)}` : "Unavailable",
              isEligible: isItemValid,
            };
          })
        : rawProducts.slice(0, 5).map((p: any) => {
            const pPrice = parsePriceValue(p.price);
            totalAmount += pPrice;
            return {
              id: String(p.id),
              name: p.name,
              unit: p.unit || "Kg",
              qty: 1,
              price: `£${pPrice.toFixed(2)}`,
              isEligible: true,
            };
          });

      // Extract real delivery fee (defaults to £5.00 if unconfigured)
      const rawDelivery = sup.delivery?.deliveryFee || sup.deliveryFee;
      const deliveryNum = typeof rawDelivery === "number" ? rawDelivery : (parsePriceValue(rawDelivery) || 5.0);
      const vatNum = totalAmount * 0.2;
      const grandTotalNum = totalAmount + deliveryNum + vatNum;

      const isEligibleForBestValue = missingItemsCount === 0 && totalAmount > 0;

      return {
        id: sup.supplierId || sup.id || String(idx + 1),
        name: sup.name,
        rating: Number(sup.rating || 9.5),
        reviews: sup.reviews || 0,
        badges: [] as { label: string; color: string }[],
        price: `£${totalAmount.toFixed(2)}`,
        deliveryFee: `£${deliveryNum.toFixed(2)}`,
        minOrder: sup.delivery?.minOrderValue ? `£${parsePriceValue(sup.delivery.minOrderValue).toFixed(2)}` : "£40.00",
        leadTime: sup.leadTime || "Next day before 7am",
        deliveryWindow: sup.deliveryWindow || "Morning (06:00 - 09:00)",
        products: breakdownProducts,
        totalAmount,
        grandTotalNum,
        isEligibleForBestValue,
        missingItemsCount,
        summary: {
          productTotal: `£${totalAmount.toFixed(2)}`,
          deliveryFee: `£${deliveryNum.toFixed(2)}`,
          vat: `£${vatNum.toFixed(2)}`,
          grandTotal: `£${grandTotalNum.toFixed(2)}`,
        },
      };
    });

    // Step 2: Dynamically rank eligible suppliers by lowest Grand Total
    const eligibleSuppliers = calculated
      .filter((s) => s.isEligibleForBestValue)
      .sort((a, b) => a.grandTotalNum - b.grandTotalNum);

    const bestValueId = eligibleSuppliers[0]?.id;
    const secondBestValueId = eligibleSuppliers[1]?.id;

    // Highest rated supplier
    const highestRated = [...calculated].sort((a, b) => b.rating - a.rating)[0];
    const highestRatedId = highestRated?.id;

    // Step 3: Assign verified dynamic badges
    return calculated.map((sup) => {
      const badges: { label: string; color: string }[] = [];

      if (sup.id === bestValueId) {
        badges.push({ label: "Best Value", color: "green" });
      } else if (sup.id === secondBestValueId) {
        badges.push({ label: "Second Best Value", color: "cyan" });
      }

      if (sup.id === highestRatedId && sup.id !== bestValueId) {
        badges.push({ label: "Best Reviews", color: "pink" });
      }

      if (sup.missingItemsCount > 0) {
        badges.push({
          label: `${sup.missingItemsCount} item${sup.missingItemsCount > 1 ? "s" : ""} unlisted`,
          color: "yellow",
        });
      }

      return {
        ...sup,
        badges,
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
            (badge: any) => badge.label === "Best Reviews" || badge.label === "Highest Rated"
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
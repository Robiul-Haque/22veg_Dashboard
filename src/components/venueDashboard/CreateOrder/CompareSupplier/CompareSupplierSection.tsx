import { useState, useMemo } from "react";
import { Search } from "lucide-react";

import SupplierGrid from "./SupplierGrid";
import Tabs from "../../../ui/Tabs";

import { useGetAllSuppliersQuery, useGetFavouritesQuery } from "../../../../redux/features/favourite/favouriteApi";
import { useGetVenueProductsQuery } from "../../../../redux/features/product/productApi";
import {
  calculatePackPurchase,
  findBestProductMatch,
  isPriceEligible,
  parsePriceValue,
} from "../../../../utils/priceHelpers";

const SUPPLIER_TABS = ["All", "Best Value", "Second Best Value", "Best Reviews", "Favourites"];

export default function CompareSupplierSection() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const { data: allSuppliersRes, isLoading: isLoadingAll, isError: suppliersError } = useGetAllSuppliersQuery();
  const { data: favResponse, isLoading: isLoadingFavs } = useGetFavouritesQuery();
  const {
    data: productsResponse,
    isLoading: isLoadingProducts,
    isError: productsError,
  } = useGetVenueProductsQuery({ limit: 1000 });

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
    const rawSuppliers = allSuppliersRes?.data || [];
    const rawProducts = productsResponse?.data || [];

    const combinedSuppliers: any[] = rawSuppliers.map((s: any) => ({
      ...s,
      id: s.supplierId || s.id,
      supplierId: s.supplierId || s.id,
    }));

    if (combinedSuppliers.length === 0) return [];
    if (cartItems.length === 0) return [];

    const calculated = combinedSuppliers.map((sup: any) => {
      const supplierCatalog = rawProducts.filter(
        (product: any) => String(product.supplierId) === String(sup.supplierId),
      );

      let totalAmount = 0;
      let missingItemsCount = 0;
      const breakdownProducts = cartItems.map((cItem: any, pIdx: number) => {
            const pName =
              (typeof cItem.product === "object" && cItem.product?.name) ||
              (typeof cItem.product === "string" ? cItem.product : "") ||
              cItem.name ||
              "Produce Item";
            const requestedPack =
              (typeof cItem.product === "object" && cItem.product?.pack) ||
              cItem.pack ||
              cItem.unit ||
              "";
            const requestedUnit =
              (typeof cItem.product === "object" && cItem.product?.unit) ||
              cItem.unit ||
              "";
            const qty = Number(cItem.quantity || 1);

            const { match: matchedCatalog } = findBestProductMatch(pName, supplierCatalog);
            const offeredPack = matchedCatalog?.pack || matchedCatalog?.unit || "";
            let packCount = qty;
            let quantityDisplay = `${qty} ${offeredPack}`.trim();
            let isItemValid = Boolean(matchedCatalog && isPriceEligible(matchedCatalog.price));

            if (isItemValid && matchedCatalog) {
              const packPurchase = calculatePackPurchase(
                qty,
                `${pName} ${requestedPack} ${requestedUnit}`,
                `${matchedCatalog.name} ${matchedCatalog.pack || ""} ${matchedCatalog.unit || ""}`,
              );
              if (packPurchase) {
                packCount = packPurchase.packCount;
                quantityDisplay = packPurchase.quantityDisplay;
              } else {
                isItemValid = false;
              }
            }

            if (!isItemValid || !matchedCatalog) {
              missingItemsCount++;
            }

            const unitPriceNum = matchedCatalog && isItemValid
              ? parsePriceValue(matchedCatalog.price)
              : 0;
            totalAmount += unitPriceNum * packCount;

            return {
              id: String(matchedCatalog?.id || cItem.id || pIdx + 1),
              name: matchedCatalog?.name || pName,
              unit: offeredPack || requestedPack || requestedUnit,
              qty: packCount,
              quantityDisplay,
              price: isItemValid ? `£${unitPriceNum.toFixed(2)}` : "Unavailable",
              isEligible: isItemValid,
            };
          });

      const delivery = sup.delivery;
      const minOrderValue = Number(delivery?.minOrderValue || 0);
      const cannotMeetMinimum =
        Boolean(delivery?.dontAcceptBelowMin) && totalAmount < minOrderValue;
      const freeDeliveryThreshold = Number(delivery?.minOrderForFreeDelivery || 0);
      const configuredDeliveryFee = Number(delivery?.deliveryFee);
      let deliveryNum = configuredDeliveryFee;
      if (freeDeliveryThreshold > 0 && totalAmount >= freeDeliveryThreshold) {
        deliveryNum = 0.0;
      }

      const vatNum = Math.round(totalAmount * 0.2 * 100) / 100;
      const grandTotalNum = Math.round((totalAmount + deliveryNum + vatNum) * 100) / 100;

      const isEligibleForBestValue =
        missingItemsCount === 0 &&
        !cannotMeetMinimum &&
        Number.isFinite(deliveryNum) &&
        totalAmount > 0;

      return {
        id: String(sup.supplierId || sup.id),
        name: sup.name,
        rating: Number(sup.rating || 0),
        reviews: Number(sup.reviews || 0),
        badges: [] as { label: string; color: string }[],
        price: `£${totalAmount.toFixed(2)}`,
        deliveryFee: deliveryNum === 0 ? "£0.00 (Free)" : `£${deliveryNum.toFixed(2)}`,
        minOrder: minOrderValue > 0 ? `£${minOrderValue.toFixed(2)}` : "No minimum",
        leadTime: "See supplier delivery terms",
        deliveryWindow: "See supplier delivery terms",
        products: breakdownProducts,
        totalAmount,
        grandTotalNum,
        isEligibleForBestValue,
        missingItemsCount,
        summary: {
          productTotal: `£${totalAmount.toFixed(2)}`,
          deliveryFee: deliveryNum === 0 ? "£0.00 (Free)" : `£${deliveryNum.toFixed(2)}`,
          vat: `£${vatNum.toFixed(2)}`,
          grandTotal: `£${grandTotalNum.toFixed(2)}`,
        },
      };
    });

    // Step 2: Rank eligible suppliers by price and rating
    const sortedByPrice = [...calculated]
      .filter((s) => s.isEligibleForBestValue)
      .sort((a, b) => a.grandTotalNum - b.grandTotalNum || b.rating - a.rating || b.reviews - a.reviews);

    const sortedByRating = [...calculated]
      .filter((s) => s.isEligibleForBestValue && s.reviews > 0)
      .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews || a.grandTotalNum - b.grandTotalNum);

    const cheapest = sortedByPrice[0];
    const secondCheapest = sortedByPrice[1];

    // Identify favourite suppliers
    const favSuppliersList = Array.isArray(favResponse?.data) ? favResponse.data : [];
    const favSupplierIdSet = new Set<string>();
    const favSupplierNameSet = new Set<string>();
    favSuppliersList.forEach((f: any) => {
      if (f.supplierId) favSupplierIdSet.add(String(f.supplierId));
      if (f.id) favSupplierIdSet.add(String(f.id));
      if (f.name) favSupplierNameSet.add(f.name.toLowerCase().trim());
    });

    const isSupplierFav = (s: any) =>
      favSupplierIdSet.has(String(s.id)) ||
      favSupplierIdSet.has(String(s.supplierId)) ||
      favSupplierNameSet.has((s.name || "").toLowerCase().trim()) ||
      Boolean(s.isFavourite);

    // Each venue can only have maximum 2 favourites
    const venueFavourites = calculated.filter((supplier) => supplier.isEligibleForBestValue && isSupplierFav(supplier)).slice(0, 2);

    let finalThree: any[] = [];

    if (venueFavourites.length === 0) {
      // 1.a If no favourites have been chosen by the venue: cheapest, second cheapest, and highest rated
      if (cheapest) finalThree.push(cheapest);
      if (secondCheapest && !finalThree.some((s) => s.id === secondCheapest.id)) {
        finalThree.push(secondCheapest);
      }
      const highestRated = sortedByRating.find((s) => !finalThree.some((sel) => sel.id === s.id));
      if (highestRated) {
        finalThree.push(highestRated);
      }
      // Safety fallback to guarantee 3 suppliers if pool has >= 3
      for (const s of sortedByPrice) {
        if (finalThree.length >= 3) break;
        if (!finalThree.some((sel) => sel.id === s.id)) {
          finalThree.push(s);
        }
      }
    } else {
      // 1.b If favourites have been chosen by the venue: cheapest, favourites (or second cheapest), favourite
      if (cheapest) finalThree.push(cheapest);

      const cheapestIsFav = venueFavourites.some((f) => f.id === cheapest?.id);

      if (venueFavourites.length === 2) {
        if (!cheapestIsFav) {
          // cheapest, favourite 1, favourite 2
          finalThree.push(venueFavourites[0]);
          finalThree.push(venueFavourites[1]);
        } else {
          // cheapest is favourite 1 -> results: cheapest, second cheapest, favourite 2
          const otherFav = venueFavourites.find((f) => f.id !== cheapest.id);
          if (secondCheapest && secondCheapest.id !== otherFav?.id) {
            finalThree.push(secondCheapest);
          }
          if (otherFav && !finalThree.some((s) => s.id === otherFav.id)) {
            finalThree.push(otherFav);
          }
        }
      } else if (venueFavourites.length === 1) {
        const singleFav = venueFavourites[0];
        if (!cheapestIsFav) {
          // cheapest, second cheapest, favourite
          if (secondCheapest && secondCheapest.id !== singleFav.id) {
            finalThree.push(secondCheapest);
          }
          finalThree.push(singleFav);
        } else {
          // cheapest is favourite -> cheapest, second cheapest, highest rated
          if (secondCheapest) finalThree.push(secondCheapest);
          const highestRated = sortedByRating.find((s) => !finalThree.some((sel) => sel.id === s.id));
          if (highestRated) finalThree.push(highestRated);
        }
      }

      // Safety fallback to guarantee 3 suppliers if available
      for (const s of sortedByPrice) {
        if (finalThree.length >= 3) break;
        if (!finalThree.some((sel) => sel.id === s.id)) {
          finalThree.push(s);
        }
      }
    }

    // If no supplier is fully eligible for the basket, still show the
    // available suppliers instead of an empty "No suppliers found" state.
    if (finalThree.length === 0 && calculated.length > 0) {
      finalThree = [...calculated].slice(0, 3);
    }

    // Limit to 3 results only
    finalThree = finalThree.slice(0, 3);

    const highestRatedOverall = sortedByRating[0];

    // Step 3: Assign verified dynamic badges to the 3 comparison results
    return finalThree.map((sup) => {
      const badges: { label: string; color: string }[] = [];
      const isFav = isSupplierFav(sup);

      if (sup.id === cheapest?.id) {
        badges.push({ label: "Best Value", color: "green" });
      } else if (sup.id === secondCheapest?.id) {
        badges.push({ label: "Second Best Value", color: "cyan" });
      }

      if (isFav) {
        badges.push({ label: "Favourite", color: "red" });
      } else if (sup.id === highestRatedOverall?.id && sup.id !== cheapest?.id) {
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
        isFavourite: isFav,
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

        case "Favourites":
          return supplier.badges?.some(
            (badge: any) => badge.label === "Favourite"
          ) || Boolean(supplier.isFavourite);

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

      {isLoadingAll || isLoadingFavs || isLoadingProducts ? (
        <div className="py-20 text-center text-gray-500 font-cormorant text-base">
          Loading suppliers...
        </div>
      ) : suppliersError || productsError ? (
        <div className="py-20 text-center text-red-600">
          Supplier and product pricing data could not be loaded. Please retry before placing an order.
        </div>
      ) : cartItems.length === 0 ? (
        <div className="py-20 text-center text-gray-500">
          Add products to your basket before comparing suppliers.
        </div>
      ) : (
        <SupplierGrid suppliers={filteredSuppliers} />
      )}
    </div>
  );
}
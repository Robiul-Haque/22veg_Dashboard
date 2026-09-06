import { useState, useMemo, useEffect } from "react";
import { AlertCircle, CheckCircle2, Edit2, History, PackageX, Search, Upload } from "lucide-react";
import { toast } from "sonner";

import { Pagination } from "../ui/Pagination";
import AddProductModal, { type Product as ImportedProduct } from "./AddProductModal";
import ConfirmPasswordModal from "./ConfirmPasswordModal";
import PdfCatalogUploadModal from "./PdfCatalogUploadModal";
import ImportHistoryModal from "./ImportHistoryModal";
import { OrderHeader } from "./OrderHeader";

import { useGetSupplierProductsQuery, useGetCategoriesQuery, useBulkUpdateProductsMutation } from "../../redux/features/product/productApi";
import type { ProductItem } from "../../types/product";

function getPriceEligibilityStatus(priceStr: string): { isEligible: boolean; label: string; badgeBg: string; badgeText: string; badgeBorder: string; priceClass: string; } {
  const numericStr = priceStr.replace(/[^0-9.]/g, "");
  const val = parseFloat(numericStr);

  if (!priceStr || isNaN(val) || val <= 0) {
    return {
      isEligible: false,
      label: "Not Eligible",
      badgeBg: "bg-[#F1F5F9]",
      badgeText: "text-[#64748B]",
      badgeBorder: "border-[#CBD5E1]",
      priceClass: "text-[#94A3B8] font-normal italic",
    };
  }

  return {
    isEligible: true,
    label: "Eligible",
    badgeBg: "bg-[#DCFCE7]",
    badgeText: "text-[#15803D]",
    badgeBorder: "border-[#BBF7D0]",
    priceClass: "text-[#0A0A0A] font-semibold",
  };
}

function parsePriceValue(raw: string): number {
  const cleaned = raw.replace(/[^0-9.]/g, "");
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : Math.round(num * 100) / 100;
}

function formatPriceDisplay(val: number): string {
  if (val <= 0) return "£0.00";
  return `£${val.toFixed(2)}`;
}

type StatusDisplayMode = "eligibility" | "availability" | "hidden";
const STATUS_COLUMN_MODE: StatusDisplayMode = "eligibility";

export type PriceListProduct = {
  id: string | number;
  sku: string;
  name: string;
  category: string;
  categoryId?: string;
  updated: string;
  unit: string;
  price: string;
  status: "Active" | "Unlisted";
};

type EditData = Record<
  string | number,
  {
    price: string;
    unit: string;
    status: PriceListProduct["status"];
  }
>;

const PAGE_SIZE = 10;

export default function ManagePrices() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editData, setEditData] = useState<EditData>({});
  const [localProducts, setLocalProducts] = useState<PriceListProduct[]>([]);

  // Modals
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isPdfUploadModalOpen, setIsPdfUploadModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);

  // Backend RTK Queries - fetch all products for supplier catalog management
  const { data: backendProductsData, isLoading: isLoadingProducts, isFetching: isFetchingProducts, refetch: refetchProducts } = useGetSupplierProductsQuery({ limit: 1000 });

  const { data: categoriesData } = useGetCategoriesQuery();
  const [bulkUpdateProducts, { isLoading: isUpdatingPrices }] = useBulkUpdateProductsMutation();

  const categories = useMemo(() => {
    // Count products per category based on loaded products to ensure 100% sync
    const countMap = new Map<string, number>();
    localProducts.forEach((p) => {
      const cat = (p.category || "General").trim().toLowerCase();
      countMap.set(cat, (countMap.get(cat) || 0) + 1);
    });

    if (categoriesData?.data && categoriesData.data.length > 0) {
      return categoriesData.data
        .map((c) => {
          const catKey = (c.label || "").trim().toLowerCase();
          const localCount = countMap.get(catKey);
          return {
            ...c,
            count: localCount !== undefined ? localCount : (c.count || 0),
          };
        })
        .filter((c) => (c.count ?? 0) > 0);
    }

    const uniqueCats = Array.from(new Set(localProducts.map((p) => p.category))).filter(Boolean);
    return uniqueCats.map((cat, i) => ({
      id: String(i + 1),
      label: cat,
      slug: cat.toLowerCase().replace(/\s+/g, "-"),
      count: localProducts.filter((p) => p.category.toLowerCase() === cat.toLowerCase()).length,
    }));
  }, [categoriesData, localProducts]);

  // Synchronize backend products with local state
  useEffect(() => {
    if (backendProductsData?.data && Array.isArray(backendProductsData.data)) {
      const mapped: PriceListProduct[] = backendProductsData.data.map((p: ProductItem, idx: number) => ({
        id: p.id,
        sku: `SKU-${p.id.slice(-5).toUpperCase() || (10000 + idx)}`,
        name: p.name,
        category: p.category?.label || "General",
        categoryId: p.categoryId,
        updated: p.updatedAt
          ? new Date(p.updatedAt).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
          : "Today",
        unit: p.unit || "unit",
        price: formatPriceDisplay(typeof p.price === "number" ? p.price : parseFloat(String(p.price || "0"))),
        status: p.status === "UNLISTED" ? "Unlisted" : "Active",
      }));
      setLocalProducts(mapped);
    } else if (backendProductsData && !backendProductsData.data) {
      setLocalProducts([]);
    }
  }, [backendProductsData]);

  // Dynamic table headings based on STATUS_COLUMN_MODE
  const tableHeadings = useMemo(() => {
    const base = ["Product Name", "Category", "Last Updated", "Unit", "Current Price (£)"];
    if (STATUS_COLUMN_MODE === "eligibility") {
      return [...base, "Compare Eligibility"];
    }
    if (STATUS_COLUMN_MODE === "availability") {
      return [...base, "Status"];
    }
    return base;
  }, []);

  // Filtered products based on search & category
  const filteredProducts = useMemo(() => {
    let list = localProducts;

    if (selectedCategory !== "all") {
      list = list.filter(
        (p) => (p.category || "").trim().toLowerCase() === selectedCategory.trim().toLowerCase()
      );
    }

    const query = search.trim().toLowerCase();
    if (!query) return list;

    return list.filter((p) => {
      const eligibility = getPriceEligibilityStatus(p.price);
      return (
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query) ||
        p.status.toLowerCase().includes(query) ||
        eligibility.label.toLowerCase().includes(query)
      );
    });
  }, [localProducts, search, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, currentPage]);

  const handleEditPrice = () => {
    const data: EditData = {};
    localProducts.forEach((p) => {
      data[p.id] = {
        price: p.price.replace("£", "").trim(),
        unit: p.unit,
        status: p.status,
      };
    });
    setEditData(data);
    setIsEditMode(true);
  };

  const handleEditChange = (
    id: string | number,
    field: keyof EditData[string | number],
    value: string
  ) => {
    setEditData((prev) => {
      const existing = prev[id] || {
        price: localProducts.find((p) => p.id === id)?.price.replace("£", "").trim() || "",
        unit: localProducts.find((p) => p.id === id)?.unit || "",
        status: localProducts.find((p) => p.id === id)?.status || "Active",
      };
      return {
        ...prev,
        [id]: { ...existing, [field]: value },
      };
    });
  };

  const handleSaveClick = () => {
    setIsConfirmModalOpen(true);
  };

  const handleConfirmUpdate = async () => {
    try {
      const updates = Object.entries(editData).map(([id, val]) => {
        const original = localProducts.find((p) => String(p.id) === String(id));
        return {
          id: String(id),
          price: parsePriceValue(val.price),
          unit: val.unit?.trim() ? val.unit.trim() : (original?.unit || "unit"),
          status: (val.status === "Unlisted" ? "UNLISTED" : "ACTIVE") as "ACTIVE" | "UNLISTED",
        };
      });

      if (updates.length > 0 && typeof updates[0].id === "string" && updates[0].id.length > 5) {
        await bulkUpdateProducts(updates).unwrap();
      }

      setLocalProducts((prev) =>
        prev.map((p) => {
          const updated = editData[p.id];
          if (!updated) return p;
          const parsed = parsePriceValue(updated.price);
          return {
            ...p,
            price: formatPriceDisplay(parsed),
            unit: updated.unit?.trim() ? updated.unit.trim() : p.unit,
            status: updated.status,
            updated: new Date().toLocaleDateString("en-GB", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }),
          };
        })
      );

      setIsConfirmModalOpen(false);
      setIsEditMode(false);
      setEditData({});
      toast.success("Prices updated and saved successfully!");
      refetchProducts();
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update prices on server");
    }
  };

  const handleCancelEdit = () => {
    setIsEditMode(false);
    setEditData({});
    toast("Edit cancelled", { icon: "↩️" });
  };

  const handleAddProducts = (newProducts: ImportedProduct[]) => {
    const mapped: PriceListProduct[] = newProducts.map((np, idx) => ({
      id: `temp-${Date.now()}-${idx}`,
      sku: `VEG-${Math.floor(10000 + Math.random() * 90000)}`,
      name: np.name,
      category: np.category,
      updated: np.updated,
      unit: np.unit,
      price: np.price,
      status: np.status,
    }));

    setLocalProducts((prev) => [...mapped, ...prev]);
    setIsAddProductModalOpen(false);
    toast.success(
      `${newProducts.length} product${newProducts.length > 1 ? "s" : ""} added successfully!`
    );
    refetchProducts();
  };

  return (
    <>
      <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
        {/* ========== TOP TITLE / BANNER SECTION (WELCOME HEADER) ========== */}
        <OrderHeader
          title="Manage Price List & Catalog"
          subtitle="Upload Excel, CSV or PDF price lists, update product availability, and manage your live comparison catalog."
          actions={
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Ingestion History Button */}
              <button
                type="button"
                onClick={() => setIsHistoryModalOpen(true)}
                className="flex h-10 items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 font-cormorant text-sm font-semibold text-[#334155] hover:bg-gray-50 transition shadow-xs cursor-pointer select-none"
              >
                <History size={16} />
                Upload History
              </button>

              {/* Upload Price List Button */}
              <button
                type="button"
                onClick={() => setIsPdfUploadModalOpen(true)}
                className="flex h-10 items-center gap-2 rounded-xl bg-forest-green hover:bg-forest-green-hover px-4 font-cormorant text-sm font-semibold text-white transition shadow-xs cursor-pointer select-none"
              >
                <Upload size={16} strokeWidth={2} />
                Upload Price List
              </button>
            </div>
          }
        />

        {/* ========== TABLE TOOLBAR / ACTIONS ========== */}
        <section className="bg-white rounded-3xl p-4 sm:p-6 border border-[#F4F4F4] shadow-xs">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Search Input & Category Filter */}
            <div className="flex flex-1 items-center gap-3">
              <div className="relative w-72">
                <Search
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                />
                <input
                  type="text"
                  placeholder="Search by product name, SKU, or category..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-10.5 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] pl-10 pr-4 font-cormorant text-sm text-[#1E293B] outline-none transition focus:border-forest-green focus:bg-white focus:ring-1 focus:ring-forest-green/20 placeholder:text-[#94A3B8]"
                />
              </div>

              {categories.length > 0 && (
                <select
                  value={selectedCategory}
                  onChange={(e) => {
                    setSelectedCategory(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="h-10.5 w-48 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 font-cormorant text-sm text-[#334155] outline-none transition focus:border-forest-green focus:bg-white cursor-pointer"
                >
                  <option value="all">All Categories ({localProducts.length})</option>
                  {categories.map((c) => (
                    <option key={c.id || c.slug} value={c.label}>
                      {c.label} ({c.count || 0})
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2.5">
              {isEditMode ? (
                <>
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="flex h-10 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 font-cormorant text-sm font-semibold text-[#64748B] hover:bg-[#F8FAFC] transition cursor-pointer select-none"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveClick}
                    disabled={isUpdatingPrices}
                    className="flex h-10 items-center gap-2 rounded-xl bg-forest-green hover:bg-forest-green-hover px-5 font-cormorant text-sm font-semibold text-white transition shadow-xs cursor-pointer select-none disabled:opacity-50"
                  >
                    <CheckCircle2 size={16} />
                    {isUpdatingPrices ? "Saving..." : "Save Changes"}
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={handleEditPrice}
                  className="flex h-10 items-center gap-2 rounded-xl bg-forest-green hover:bg-forest-green-hover px-4 font-cormorant text-sm font-semibold text-white transition shadow-xs cursor-pointer select-none"
                >
                  <Edit2 size={15} />
                  Edit Prices
                </button>
              )}
            </div>
          </div>

          {/* ========== PRODUCTS TABLE ========== */}
          <div className="overflow-hidden rounded-xl border border-[#E5E7EB]">
            <div className="overflow-x-auto">
              <table className="table-fixed w-full min-w-195 text-left border-collapse">
                <colgroup>
                  <col className="w-[30%]" />
                  <col className="w-[16%]" />
                  <col className="w-[14%]" />
                  <col className="w-[12%]" />
                  <col className="w-[14%]" />
                  <col className="w-[14%]" />
                </colgroup>
                <thead>
                  <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC]">
                    {tableHeadings.map((h, i) => (
                      <th
                        key={i}
                        className="px-5 py-3.5 font-cormorant text-xs font-semibold uppercase tracking-wider text-[#64748B] whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] bg-white">
                  {(isLoadingProducts || isFetchingProducts) && localProducts.length === 0 ? (
                    // Skeleton Loading Rows
                    [...Array(6)].map((_, idx) => (
                      <tr key={idx} className="animate-pulse">
                        <td className="px-5 py-4 space-y-2">
                          <div className="h-4.5 w-44 rounded-md bg-gray-200" />
                          <div className="h-3 w-20 rounded-md bg-gray-100" />
                        </td>
                        <td className="px-5 py-4">
                          <div className="h-4 w-28 rounded-md bg-gray-200" />
                        </td>
                        <td className="px-5 py-4">
                          <div className="h-4 w-20 rounded-md bg-gray-100" />
                        </td>
                        <td className="px-5 py-4">
                          <div className="h-4 w-12 rounded-md bg-gray-100" />
                        </td>
                        <td className="px-5 py-4">
                          <div className="h-4.5 w-16 rounded-md bg-gray-200" />
                        </td>
                        {STATUS_COLUMN_MODE !== "hidden" && (
                          <td className="px-5 py-4">
                            <div className="h-6 w-20 rounded-full bg-gray-100" />
                          </td>
                        )}
                      </tr>
                    ))
                  ) : paginatedProducts.length > 0 ? (
                    paginatedProducts.map((product) => {
                      const eligibility = getPriceEligibilityStatus(product.price);
                      const currentEdit = editData[product.id];

                      return (
                        <tr
                          key={product.id}
                          className="transition hover:bg-[#F8FAFC]/80 group"
                        >
                          {/* Name & SKU */}
                          <td className="px-5 py-4 min-w-0">
                            <p className="font-cormorant text-base font-semibold text-[#0A0A0A] truncate" title={product.name}>
                              {product.name}
                            </p>
                            <span className="font-mono text-xs text-[#94A3B8]">
                              {product.sku}
                            </span>
                          </td>

                          {/* Category */}
                          <td className="px-5 py-4 font-cormorant text-sm text-[#475569] truncate" title={product.category}>
                            {product.category}
                          </td>

                          {/* Last Updated */}
                          <td className="px-5 py-4 font-cormorant text-sm text-[#64748B] whitespace-nowrap">
                            {product.updated}
                          </td>

                          {/* Unit */}
                          <td className="px-5 py-4 whitespace-nowrap">
                            {isEditMode ? (
                              <input
                                type="text"
                                value={currentEdit?.unit ?? product.unit}
                                onChange={(e) =>
                                  handleEditChange(product.id, "unit", e.target.value)
                                }
                                className="h-8 w-20 rounded-md border border-forest-green bg-white px-2 font-cormorant text-sm text-[#0A0A0A] outline-none"
                              />
                            ) : (
                              <span className="font-cormorant text-sm text-[#475569]">
                                {product.unit}
                              </span>
                            )}
                          </td>

                          {/* Price */}
                          <td className="px-5 py-4 whitespace-nowrap">
                            {isEditMode ? (
                              <div className="relative w-28">
                                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 font-cormorant text-sm text-[#64748B]">
                                  £
                                </span>
                                <input
                                  type="text"
                                  value={currentEdit?.price ?? product.price.replace("£", "").trim()}
                                  onChange={(e) =>
                                    handleEditChange(product.id, "price", e.target.value)
                                  }
                                  className="h-8 w-full rounded-md border border-forest-green bg-white pl-6 pr-2 font-cormorant text-sm font-semibold text-[#0A0A0A] outline-none"
                                />
                              </div>
                            ) : (
                              <span className={`font-cormorant text-base ${eligibility.priceClass}`}>
                                {product.price}
                              </span>
                            )}
                          </td>

                          {/* Eligibility / Status Badge */}
                          {STATUS_COLUMN_MODE === "eligibility" && (
                            <td className="px-5 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-cormorant text-xs font-semibold select-none border whitespace-nowrap ${eligibility.badgeBg} ${eligibility.badgeText} ${eligibility.badgeBorder}`}
                              >
                                {eligibility.isEligible ? (
                                  <CheckCircle2 size={12} strokeWidth={2.5} />
                                ) : (
                                  <AlertCircle size={12} strokeWidth={2.5} />
                                )}
                                {eligibility.label}
                              </span>
                            </td>
                          )}

                          {STATUS_COLUMN_MODE === "availability" && (
                            <td className="px-5 py-4 whitespace-nowrap">
                              {isEditMode ? (
                                <select
                                  value={currentEdit?.status ?? product.status}
                                  onChange={(e) =>
                                    handleEditChange(
                                      product.id,
                                      "status",
                                      e.target.value as PriceListProduct["status"]
                                    )
                                  }
                                  className="h-8 rounded-md border border-forest-green bg-white px-2 font-cormorant text-xs font-semibold text-[#0A0A0A] outline-none"
                                >
                                  <option value="Active">Active</option>
                                  <option value="Unlisted">Unlisted</option>
                                </select>
                              ) : (
                                <span
                                  className={`inline-flex min-w-17.5 items-center justify-center rounded-full px-3 py-1 font-cormorant text-xs font-semibold select-none whitespace-nowrap ${product.status === "Active"
                                    ? "bg-[#DCFCE7] text-[#15803D] border border-[#BBF7D0]"
                                    : "bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE]"
                                    }`}
                                >
                                  {product.status}
                                </span>
                              )}
                            </td>
                          )}
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td
                        colSpan={tableHeadings.length}
                        className="py-14 text-center"
                      >
                        <div className="flex flex-col items-center justify-center space-y-3">
                          <div className="flex size-12 items-center justify-center rounded-2xl bg-[#F1F5F9] text-[#94A3B8]">
                            <PackageX size={24} />
                          </div>
                          <div>
                            <p className="font-cormorant text-lg font-bold text-[#1E293B]">
                              {search || selectedCategory !== "all"
                                ? "No products found matching your filter"
                                : "No products found in catalog"}
                            </p>
                            <p className="font-cormorant text-xs text-[#64748B] mt-0.5">
                              {search || selectedCategory !== "all"
                                ? "Try adjusting your search terms or category filter."
                                : "Upload your Excel, CSV or PDF price list above to populate your live prices."}
                            </p>
                          </div>
                          {!search && selectedCategory === "all" && (
                            <button
                              type="button"
                              onClick={() => setIsPdfUploadModalOpen(true)}
                              className="mt-2 flex items-center gap-1.5 rounded-xl bg-forest-green px-4 py-2 font-cormorant text-xs font-semibold text-white shadow-xs hover:bg-forest-green-hover transition cursor-pointer"
                            >
                              <Upload size={14} />
                              Upload Price List
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* ---------- Pagination ---------- */}
          {totalPages > 1 && (
            <div className="pt-4">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onChange={setCurrentPage}
              />
            </div>
          )}
        </section>
      </div>

      {/* ========== ADD PRODUCT MODAL ========== */}
      <AddProductModal
        isOpen={isAddProductModalOpen}
        onClose={() => setIsAddProductModalOpen(false)}
        onAddProducts={handleAddProducts}
      />

      {/* ========== CONFIRM UPDATE MODAL ========== */}
      <ConfirmPasswordModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleConfirmUpdate}
      />

      {/* ========== PDF CATALOG UPLOAD MODAL ========== */}
      <PdfCatalogUploadModal
        isOpen={isPdfUploadModalOpen}
        onClose={() => setIsPdfUploadModalOpen(false)}
        onSuccess={() => {
          refetchProducts();
        }}
      />

      {/* ========== PDF INGESTION HISTORY MODAL ========== */}
      <ImportHistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
      />
    </>
  );
}

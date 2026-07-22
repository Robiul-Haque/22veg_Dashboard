"use client";

import { useMemo, useState } from "react";
import { Bell, ChevronLeft, ChevronRight, Download, Pencil, Plus, Search, Upload } from "lucide-react";
import { cn } from "../../lib/cn";
import { motion } from "framer-motion";
import { toast } from "sonner";
import AddProductModal from "./AddProductModal";
import ConfirmPasswordModal from "./ConfirmPasswordModal";
import type { Product as ImportedProduct } from "./AddProductModal";


type PriceListProduct = {
  id: number;
  name: string;
  category: string;
  updated: string;
  unit: string;
  price: string;
  status: "Active" | "Unlisted";
};

type EditData = Record<number, { price: string; unit: string; status: PriceListProduct["status"]; }>;

const initialProducts: PriceListProduct[] = [
  { id: 1, name: "Potatoes (Mars Piper)", category: "Onions & Potatoes", updated: "09 Feb, 2025", unit: "Kg", price: "£22.00", status: "Active" },
  { id: 2, name: "Carrots (Washed)", category: "Onions & Potatoes", updated: "12 Feb, 2025", unit: "Beg", price: "£29.99", status: "Unlisted" },
  { id: 3, name: "Potatoes (Peeled)", category: "Carrots & Parsnips", updated: "13 Feb, 2025", unit: "Kg", price: "£34.99", status: "Active" },
  { id: 4, name: "Broccoli (Fresh)", category: "Tomatoes & Eggplants", updated: "14 Feb, 2025", unit: "Kg", price: "£39.99", status: "Unlisted" },
  { id: 5, name: "Spinach (Organic)", category: "Bell Peppers & Zucchini", updated: "15 Feb, 2025", unit: "Beg", price: "£49.99", status: "Active" },
  { id: 6, name: "Tomatoes (Ripe)", category: "Spinach & Kale", updated: "16 Feb, 2025", unit: "Beg", price: "£39.99", status: "Active" },
  { id: 7, name: "Cucumbers (Sliced)", category: "Garlic & Shallots", updated: "17 Feb, 2025", unit: "Kg", price: "£24.99", status: "Active" },
  { id: 8, name: "Bell Peppers (Chopped)", category: "Mushrooms & Broccoli", updated: "18 Feb, 2025", unit: "Beg", price: "£44.99", status: "Unlisted" },
  { id: 9, name: "Zucchini (Grated)", category: "Cucumbers & Radishes", updated: "19 Feb, 2025", unit: "Beg", price: "£54.99", status: "Active" },
  { id: 10, name: "Onions (Diced)", category: "Lettuce & Arugula", updated: "20 Feb, 2025", unit: "Kg", price: "£39.99", status: "Active" },
];

const TABLE_HEADINGS = ["Product Name", "Category", "Last Updated", "Unit", "Current Price (£)", "Status"];

const PAGE_SIZE = 5;

export default function ManagePrices() {
  const [products, setProducts] = useState<PriceListProduct[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editData, setEditData] = useState<EditData>({});
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE));

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((p) => p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query) || p.status.toLowerCase().includes(query));
  }, [products, search]);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, currentPage]);

  const handleEditPrice = () => {
    const data: EditData = {};
    products.forEach((p) => { data[p.id] = { price: p.price.replace("£", ""), unit: p.unit, status: p.status }; });
    setEditData(data);
    setIsEditMode(true);
  };

  const handleEditChange = (id: number, field: keyof EditData[number], value: string) => {
    setEditData((prev) => ({ ...prev, [id]: { ...prev[id], [field]: value } }));
  };

  const handleSaveClick = () => {
    setIsConfirmModalOpen(true);
  };

  const handleConfirmUpdate = () => {
    setProducts((prev) =>
      prev.map((p) => {
        const updated = editData[p.id];
        if (!updated) return p;
        return {
          ...p,
          price: `£${updated.price}`,
          unit: updated.unit,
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
    toast.success("Prices updated successfully!");
  };

  const handleCancelEdit = () => {
    setIsEditMode(false);
    setEditData({});
    toast("Edit cancelled", { icon: "ℹ️" });
  };

  const handleAddProducts = (newProducts: ImportedProduct[]) => {
    const mapped: PriceListProduct[] = newProducts.map((np, idx) => ({
      id: Date.now() + idx,
      name: np.name,
      category: np.category,
      updated: np.updated,
      unit: np.unit,
      price: np.price,
      status: np.status,
    }));

    setProducts((prev) => [...mapped, ...prev]);
    setIsAddProductModalOpen(false);
    toast.success(
      `${newProducts.length} product${newProducts.length > 1 ? "s" : ""} added successfully!`
    );
  };

  const getPages = () => {
    if (totalPages <= 7) {
      return Array.from(
        { length: totalPages },
        (_, i) => i + 1
      );
    }

    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }

    if (currentPage >= totalPages - 3) {
      return [
        1,
        "...",
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <>
      <main className="min-h-screen w-full bg-bg-light p-4 sm:p-6">
        <div className="mx-auto w-full space-y-6">
          {/* ========== HEADER ========== */}
          <section className="flex items-center justify-between rounded-3xl bg-white px-5 py-5 sm:px-7">
            <div>
              <h1 className="font-cormorant text-[24px] font-medium leading-9 text-[#0A0A0A] sm:text-[28px] md:text-[32px] md:leading-10">
                Price List
              </h1>
              <p className="mt-1 font-cormorant text-base leading-6 text-[#64748B]">
                Manage your product catalogue and pricing
              </p>
            </div>
            <button
              type="button"
              className="flex size-9 items-center justify-center rounded-full bg-[#F4F4F4] text-[#363B54] transition hover:bg-[#EDEDED]"
            >
              <Bell size={16} strokeWidth={1.7} />
            </button>
          </section>

          {/* ========== CONTENT ========== */}
          <section className="rounded-3xl bg-white p-4 sm:p-6">
            {/* ---------- Toolbar ---------- */}
            <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center">
              <div className="relative flex-1">
                <Search
                  size={15}
                  strokeWidth={1.7}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#363B54]"
                />
                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search products..."
                  className="h-9 w-full rounded-md border border-[#E8E8E8] bg-white pl-9 pr-3 font-cormorant text-sm text-[#363B54] outline-none transition placeholder:text-[#A1A1AA] focus:border-forest-green"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {/* Template */}
                <button
                  type="button"
                  className="flex h-9 items-center gap-2 rounded-md border border-forest-green bg-white px-3 font-cormorant text-sm text-forest-green transition hover:bg-[#F2F7F4]"
                >
                  <Download size={14} strokeWidth={1.7} />
                  Template
                </button>

                {/* Bulk Upload */}
                <button
                  type="button"
                  className="flex h-9 items-center gap-2 rounded-md bg-forest-green px-3 font-cormorant text-sm text-white transition hover:opacity-90"
                >
                  <Upload size={14} strokeWidth={1.7} />
                  Bulk upload
                </button>

                {/* Edit / Save / Cancel */}
                {!isEditMode ? (
                  <button
                    type="button"
                    onClick={handleEditPrice}
                    className="flex h-9 items-center gap-2 rounded-md border border-[#E8E8E8] bg-white px-3 font-cormorant text-sm text-[#363B54] transition hover:border-forest-green"
                  >
                    <Pencil size={13} strokeWidth={1.7} />
                    Edit Price
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="flex h-9 items-center gap-2 rounded-md border border-[#E8E8E8] bg-white px-3 font-cormorant text-sm text-[#6B7280] transition hover:border-red-300 hover:text-red-500"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveClick}
                      className="h-9 rounded-md bg-forest-green px-5 font-cormorant text-sm text-white transition hover:opacity-90"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* ---------- Table ---------- */}
            <div className="overflow-hidden rounded-xl border border-[#F4F4F4]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-212.5 border-collapse">
                  <thead>
                    <tr className="h-9 bg-[#F4F4F4]">
                      {TABLE_HEADINGS.map((heading) => (
                        <th
                          key={heading}
                          className="px-4 text-center font-cormorant text-sm font-bold leading-5 text-[#363B54]"
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedProducts.length > 0 ? (
                      paginatedProducts.map((product) => {
                        const edit = editData[product.id];
                        return (
                          <tr
                            key={product.id}
                            className="h-9.5 border-t border-[#F4F4F4] transition hover:bg-[#FAFAFA]"
                          >
                            {/* Name */}
                            <td className="max-w-48 px-4 text-center">
                              <span className="block truncate font-cormorant text-base text-[#363B54]">
                                {product.name}
                              </span>
                            </td>

                            {/* Category */}
                            <td className="max-w-48 px-4 text-center">
                              <span className="block truncate font-cormorant text-base text-[#363B54]">
                                {product.category}
                              </span>
                            </td>

                            {/* Last Updated */}
                            <td className="whitespace-nowrap px-4 text-center font-cormorant text-base text-[#363B54]">
                              {product.updated}
                            </td>

                            {/* Unit */}
                            <td className="px-4 text-center">
                              {isEditMode && edit ? (
                                <select
                                  value={edit.unit}
                                  onChange={(e) =>
                                    handleEditChange(product.id, "unit", e.target.value)
                                  }
                                  className="rounded-md border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-1 font-cormorant text-sm text-[#363B54] outline-none focus:border-forest-green"
                                >
                                  <option value="Kg">Kg</option>
                                  <option value="Beg">Beg</option>
                                  <option value="Bag">Bag</option>
                                </select>
                              ) : (
                                <span className="font-cormorant text-base text-[#363B54]">
                                  {product.unit}
                                </span>
                              )}
                            </td>

                            {/* Price */}
                            <td className="px-4 text-center">
                              {isEditMode && edit ? (
                                <div className="inline-flex items-center gap-0.5">
                                  <span className="font-cormorant text-base text-[#363B54]">£</span>
                                  <input
                                    value={edit.price}
                                    onChange={(e) =>
                                      handleEditChange(product.id, "price", e.target.value)
                                    }
                                    className="w-20 rounded-md border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-1 text-right font-cormorant text-sm text-[#363B54] outline-none focus:border-forest-green"
                                  />
                                </div>
                              ) : (
                                <span className="font-cormorant text-base text-[#363B54]">
                                  {product.price}
                                </span>
                              )}
                            </td>

                            {/* Status */}
                            <td className="px-4 text-center">
                              {isEditMode && edit ? (
                                <select
                                  value={edit.status}
                                  onChange={(e) =>
                                    handleEditChange(product.id, "status", e.target.value)
                                  }
                                  className="rounded-md border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-1 font-cormorant text-sm outline-none focus:border-forest-green"
                                >
                                  <option value="Active">Active</option>
                                  <option value="Unlisted">Unlisted</option>
                                </select>
                              ) : (
                                <span
                                  className={`inline-flex min-w-15 items-center justify-center rounded-md px-3 py-1 font-cormorant text-xs font-normal leading-4 ${product.status === "Active"
                                    ? "bg-[#DCFCE7] text-[#15803D]"
                                    : "bg-[#DBEAFE] text-[#2563EB]"
                                    }`}
                                >
                                  {product.status}
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td
                          colSpan={6}
                          className="h-24 text-center font-cormorant text-base text-[#8A8D9A]"
                        >
                          No products found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* ---------- Add New Product Button ---------- */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 600, damping: 15 }}
              onClick={() => setIsAddProductModalOpen(true)}
              className="mt-4 flex h-9 items-center gap-2 rounded-md bg-forest-green px-4 font-cormorant text-sm font-medium text-white transition hover:opacity-90"
            >
              <Plus size={15} strokeWidth={2} />
              Add New Products
            </motion.button>

            {/* ---------- Pagination ---------- */}
            {totalPages > 1 && (
              <nav
                className="mt-8 flex items-center justify-center gap-2"
                aria-label="Pagination"
              >
                <button
                  type="button"
                  aria-label="Previous page"
                  disabled={currentPage === 1}
                  onClick={() => goToPage(currentPage - 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#363B54] transition-all duration-200 hover:border-primary hover:bg-primary/5 disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronLeft size={18} />
                </button>

                {getPages().map((page, index) =>
                  page === "..." ? (
                    <span
                      key={`ellipsis-${index}`}
                      className="flex h-10 w-10 items-center justify-center text-sm font-medium text-[#94A3B8]"
                    >
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      type="button"
                      aria-current={
                        page === currentPage ? "page" : undefined
                      }
                      onClick={() => goToPage(Number(page))}
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-200",
                        page === currentPage
                          ? "border-primary bg-primary text-white shadow-sm"
                          : "border-[#E5E7EB] bg-white text-[#363B54] hover:border-primary hover:bg-primary/5"
                      )}
                    >
                      {page}
                    </button>
                  )
                )}

                <button
                  type="button"
                  aria-label="Next page"
                  disabled={currentPage === totalPages}
                  onClick={() => goToPage(currentPage + 1)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#363B54] transition-all duration-200 hover:border-primary hover:bg-primary/5 disabled:pointer-events-none disabled:opacity-40"
                >
                  <ChevronRight size={18} />
                </button>
              </nav>
            )}
          </section>
        </div>
      </main>

      {/* ========== ADD PRODUCT MODAL ========== */}
      <AddProductModal
        isOpen={isAddProductModalOpen}
        onClose={() => setIsAddProductModalOpen(false)}
        onAddProducts={handleAddProducts}
      />

      {/* ========== CONFIRM PASSWORD MODAL ========== */}
      <ConfirmPasswordModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        onConfirm={handleConfirmUpdate}
      />
    </>
  );
}
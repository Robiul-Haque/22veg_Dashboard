"use client";

import { useMemo, useState } from "react";
import { Download, Pencil, Plus, Search, Upload } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Pagination } from "../ui/Pagination";
import { OrderHeader } from "./OrderHeader";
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
          updated: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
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

  return (
    <>
      <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
        {/* ========== HEADER ========== */}
        <OrderHeader
          title="Price List"
          subtitle="Manage your product catalogue and pricing"
        />

        {/* ========== CONTENT CARD ========== */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 border border-[#F4F4F4] shadow-xs">
          {/* ---------- Toolbar ---------- */}
          <div className="mb-5 flex flex-col gap-3.5 xl:flex-row xl:items-center">
            <div className="relative flex-1">
              <Search
                size={16}
                strokeWidth={1.7}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
              />
              <input
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search products..."
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 font-cormorant text-base text-[#363B54] outline-none transition placeholder:text-[#9CA3AF] focus:border-forest-green focus:ring-2 focus:ring-forest-green/20"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Template */}
              <button
                type="button"
                className="flex h-10 items-center gap-2 rounded-xl border border-forest-green/30 bg-white px-4 font-cormorant text-sm font-semibold text-forest-green transition hover:bg-[#E8F5EE] hover:border-forest-green cursor-pointer select-none"
              >
                <Download size={15} strokeWidth={1.7} />
                Template
              </button>

              {/* Bulk Upload */}
              <button
                type="button"
                className="flex h-10 items-center gap-2 rounded-xl bg-forest-green hover:bg-forest-green-hover px-4 font-cormorant text-sm font-semibold text-white transition shadow-xs cursor-pointer select-none"
              >
                <Upload size={15} strokeWidth={1.7} />
                Bulk upload
              </button>

              {/* Edit / Save / Cancel */}
              {!isEditMode ? (
                <button
                  type="button"
                  onClick={handleEditPrice}
                  className="flex h-10 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 font-cormorant text-sm font-semibold text-[#363B54] transition hover:border-forest-green hover:text-forest-green cursor-pointer select-none"
                >
                  <Pencil size={14} strokeWidth={1.7} />
                  Edit Price
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="flex h-10 items-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-4 font-cormorant text-sm font-semibold text-[#64748B] transition hover:border-red-300 hover:text-red-600 cursor-pointer select-none"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveClick}
                    className="h-10 rounded-xl bg-forest-green hover:bg-forest-green-hover px-6 font-cormorant text-sm font-semibold text-white transition shadow-xs cursor-pointer select-none"
                  >
                    Save
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* ---------- Table ---------- */}
          <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs">
            <div className="overflow-x-auto scrollbar-none">
              <table className="table-fixed w-full min-w-175 border-separate border-spacing-0 font-cormorant text-left">
                <colgroup>
                  <col className="w-[18%]" />
                  <col className="w-[18%]" />
                  <col className="w-[16%]" />
                  <col className="w-[16%]" />
                  <col className="w-[16%]" />
                  <col className="w-[16%]" />
                </colgroup>
                <thead>
                  <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                    {TABLE_HEADINGS.map((heading) => (
                      <th
                        key={heading}
                        className="px-4 sm:px-6 py-3.5 text-center font-cormorant text-xs sm:text-sm font-bold text-[#363B54]"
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
                          className="h-12 border-b border-[#F0F0F0] transition-colors duration-150 hover:bg-[#F9FAFB]"
                        >
                          {/* Name */}
                          <td className="max-w-48 px-4 text-center">
                            <span className="block truncate font-cormorant text-base font-medium text-[#363B54]">
                              {product.name}
                            </span>
                          </td>

                          {/* Category */}
                          <td className="max-w-48 px-4 text-center">
                            <span className="block truncate font-cormorant text-base font-normal text-[#64748B]">
                              {product.category}
                            </span>
                          </td>

                          {/* Last Updated */}
                          <td className="whitespace-nowrap px-4 text-center font-cormorant text-base text-[#64748B]">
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
                                className="appearance-none rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] hover:bg-gray-100 px-3 py-1.5 font-cormorant text-sm text-[#374151] outline-none focus:border-forest-green focus:ring-1 focus:ring-forest-green/20 transition cursor-pointer select-none"
                              >
                                <option value="Kg">Kg</option>
                                <option value="Beg">Beg</option>
                                <option value="Bag">Bag</option>
                              </select>
                            ) : (
                              <span className="font-cormorant text-base font-medium text-[#363B54]">
                                {product.unit}
                              </span>
                            )}
                          </td>

                          {/* Price */}
                          <td className="px-4 text-center">
                            {isEditMode && edit ? (
                              <div className="inline-flex items-center gap-0.5">
                                <span className="font-cormorant text-base font-semibold text-[#363B54]">£</span>
                                <input
                                  value={edit.price}
                                  onChange={(e) =>
                                    handleEditChange(product.id, "price", e.target.value)
                                  }
                                  className="w-20 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-1 text-right font-cormorant text-sm font-semibold text-[#363B54] outline-none focus:border-forest-green focus:ring-2 focus:ring-forest-green/20"
                                />
                              </div>
                            ) : (
                              <span className="font-cormorant text-base font-bold text-[#013220]">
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
                                className="appearance-none rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] hover:bg-gray-100 px-3 py-1.5 font-cormorant text-sm text-[#374151] outline-none focus:border-forest-green focus:ring-1 focus:ring-forest-green/20 transition cursor-pointer select-none"
                              >
                                <option value="Active">Active</option>
                                <option value="Unlisted">Unlisted</option>
                              </select>
                            ) : (
                              <span
                                className={`inline-flex min-w-17.5 items-center justify-center rounded-full px-3 py-1 font-cormorant text-xs font-semibold select-none ${product.status === "Active"
                                  ? "bg-[#DCFCE7] text-[#15803D] border border-[#BBF7D0]"
                                  : "bg-[#DBEAFE] text-[#1D4ED8] border border-[#BFDBFE]"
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
                        className="h-24 text-center font-cormorant text-base text-[#64748B]"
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
            className="mt-5 flex h-10 items-center gap-2 rounded-xl bg-forest-green hover:bg-forest-green-hover px-5 font-cormorant text-sm font-semibold text-white transition shadow-xs cursor-pointer select-none"
          >
            <Plus size={16} strokeWidth={2} />
            Add New Products
          </motion.button>

          {/* ---------- Pagination ---------- */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onChange={setCurrentPage}
              className="mt-8"
            />
          )}
        </section>
      </div>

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
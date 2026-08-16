import { useMemo, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Download, FileSpreadsheet, HelpCircle, Pencil, Plus, Search, Upload, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { Pagination } from "../ui/Pagination";
import { OrderHeader } from "./OrderHeader";
import AddProductModal from "./AddProductModal";
import ConfirmPasswordModal from "./ConfirmPasswordModal";
import type { Product as ImportedProduct } from "./AddProductModal";
import {batchUpsertPriceList,formatPriceDisplay,getPriceEligibilityStatus,isPriceEligible,parsePriceValue} from "../../utils/priceHelpers";

export type StatusDisplayMode = "eligibility" | "availability" | "hidden";

export const STATUS_COLUMN_MODE: StatusDisplayMode = "eligibility";

export type PriceListProduct = {
  id: number;
  sku: string;
  name: string;
  category: string;
  updated: string;
  unit: string;
  price: string;
  status: "Active" | "Unlisted";
};

type EditData = Record<
  number,
  {
    price: string;
    unit: string;
    status: PriceListProduct["status"];
  }
>;

const initialProducts: PriceListProduct[] = [
  // --- Page 1 (10 items, 2 Not Eligible) ---
  { id: 1, sku: "VEG-44771", name: "Potatoes (Mars Piper)", category: "Onions & Potatoes", updated: "09 Feb, 2025", unit: "Kg", price: "£22.00", status: "Active" },
  { id: 2, sku: "VEG-44772", name: "Carrots (Washed)", category: "Onions & Potatoes", updated: "12 Feb, 2025", unit: "Beg", price: "£29.99", status: "Active" },
  { id: 3, sku: "VEG-44773", name: "Potatoes (Peeled)", category: "Carrots & Parsnips", updated: "13 Feb, 2025", unit: "Kg", price: "£34.99", status: "Active" },
  { id: 4, sku: "VEG-44774", name: "Seasonal Squash (Unpriced)", category: "Mushrooms & Broccoli", updated: "14 Feb, 2025", unit: "Beg", price: "£0.00", status: "Active" },
  { id: 5, sku: "VEG-44775", name: "Broccoli (Fresh)", category: "Tomatoes & Eggplants", updated: "15 Feb, 2025", unit: "Kg", price: "£39.99", status: "Active" },
  { id: 6, sku: "VEG-44776", name: "Spinach (Organic)", category: "Bell Peppers & Zucchini", updated: "16 Feb, 2025", unit: "Beg", price: "£49.99", status: "Active" },
  { id: 7, sku: "VEG-44777", name: "Heirloom Pumpkin (Unpriced)", category: "Carrots & Parsnips", updated: "17 Feb, 2025", unit: "Unit", price: "£0.00", status: "Active" },
  { id: 8, sku: "VEG-44778", name: "Tomatoes (Ripe)", category: "Spinach & Kale", updated: "18 Feb, 2025", unit: "Beg", price: "£39.99", status: "Active" },
  { id: 9, sku: "VEG-44779", name: "Cucumbers (Sliced)", category: "Garlic & Shallots", updated: "19 Feb, 2025", unit: "Kg", price: "£24.99", status: "Active" },
  { id: 10, sku: "VEG-44780", name: "Zucchini (Grated)", category: "Cucumbers & Radishes", updated: "19 Feb, 2025", unit: "Beg", price: "£54.99", status: "Active" },

  // --- Page 2 (10 items, 2 Not Eligible) ---
  { id: 11, sku: "VEG-44781", name: "Wild Forest Mushrooms", category: "Mushrooms & Broccoli", updated: "20 Feb, 2025", unit: "Kg", price: "£0.00", status: "Active" },
  { id: 12, sku: "VEG-44782", name: "Onions (Diced)", category: "Lettuce & Arugula", updated: "20 Feb, 2025", unit: "Kg", price: "£39.99", status: "Active" },
  { id: 13, sku: "VEG-44783", name: "Red Cabbage (Fresh)", category: "Salad & Greens", updated: "21 Feb, 2025", unit: "Unit", price: "£18.50", status: "Active" },
  { id: 14, sku: "VEG-44784", name: "Baby Leeks (Unpriced)", category: "Onions & Potatoes", updated: "21 Feb, 2025", unit: "Beg", price: "£0.00", status: "Active" },
  { id: 15, sku: "VEG-44785", name: "Cherry Tomatoes (Plum)", category: "Tomatoes & Eggplants", updated: "22 Feb, 2025", unit: "Kg", price: "£42.00", status: "Active" },
  { id: 16, sku: "VEG-44786", name: "Sweet Corn (Husks)", category: "Carrots & Parsnips", updated: "22 Feb, 2025", unit: "Unit", price: "£16.99", status: "Active" },
  { id: 17, sku: "VEG-44787", name: "Cauliflower (White)", category: "Mushrooms & Broccoli", updated: "23 Feb, 2025", unit: "Unit", price: "£28.50", status: "Active" },
  { id: 18, sku: "VEG-44788", name: "Fresh Rosemary Bundles", category: "Herbs & Seasonings", updated: "23 Feb, 2025", unit: "Beg", price: "£14.50", status: "Active" },
  { id: 19, sku: "VEG-44789", name: "Parsnips (Unpriced)", category: "Carrots & Parsnips", updated: "24 Feb, 2025", unit: "Kg", price: "£0.00", status: "Active" },
  { id: 20, sku: "VEG-44790", name: "Button Mushrooms", category: "Mushrooms & Broccoli", updated: "24 Feb, 2025", unit: "Beg", price: "£31.20", status: "Active" },

  // --- Page 3 (10 items, 2 Not Eligible) ---
  { id: 21, sku: "VEG-44791", name: "Green Asparagus", category: "Salad & Greens", updated: "25 Feb, 2025", unit: "Beg", price: "£48.00", status: "Active" },
  { id: 22, sku: "VEG-44792", name: "Fresh Mint Leaves (Unpriced)", category: "Herbs & Seasonings", updated: "25 Feb, 2025", unit: "Beg", price: "£0.00", status: "Active" },
  { id: 23, sku: "VEG-44793", name: "Red Bell Peppers", category: "Bell Peppers & Zucchini", updated: "26 Feb, 2025", unit: "Kg", price: "£36.75", status: "Active" },
  { id: 24, sku: "VEG-44794", name: "Butterhead Lettuce", category: "Salad & Greens", updated: "26 Feb, 2025", unit: "Unit", price: "£15.20", status: "Active" },
  { id: 25, sku: "VEG-44795", name: "King Oyster Mushrooms", category: "Mushrooms & Broccoli", updated: "27 Feb, 2025", unit: "Kg", price: "£44.50", status: "Active" },
  { id: 26, sku: "VEG-44796", name: "Yellow Courgettes (Unpriced)", category: "Bell Peppers & Zucchini", updated: "27 Feb, 2025", unit: "Beg", price: "£0.00", status: "Active" },
  { id: 27, sku: "VEG-44797", name: "Savoy Cabbage", category: "Salad & Greens", updated: "28 Feb, 2025", unit: "Unit", price: "£19.80", status: "Active" },
  { id: 28, sku: "VEG-44798", name: "Spring Onions (Bunch)", category: "Onions & Potatoes", updated: "28 Feb, 2025", unit: "Beg", price: "£12.40", status: "Active" },
  { id: 29, sku: "VEG-44799", name: "Purple Beetroot (Raw)", category: "Carrots & Parsnips", updated: "01 Mar, 2025", unit: "Kg", price: "£21.00", status: "Active" },
  { id: 30, sku: "VEG-44800", name: "Fresh Coriander Bunches", category: "Herbs & Seasonings", updated: "01 Mar, 2025", unit: "Beg", price: "£13.50", status: "Active" },
];

const PAGE_SIZE = 10;

export default function ManagePrices() {
  const [products, setProducts] = useState<PriceListProduct[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editData, setEditData] = useState<EditData>({});
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isBulkUploadModalOpen, setIsBulkUploadModalOpen] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((p) => {
      const eligibility = getPriceEligibilityStatus(p.price);
      return (
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query) ||
        p.status.toLowerCase().includes(query) ||
        eligibility.label.toLowerCase().includes(query)
      );
    });
  }, [products, search]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, currentPage]);

  const handleEditPrice = () => {
    const data: EditData = {};
    products.forEach((p) => {
      data[p.id] = {
        price: p.price.replace("£", ""),
        unit: p.unit,
        status: p.status,
      };
    });
    setEditData(data);
    setIsEditMode(true);
  };

  const handleEditChange = (
    id: number,
    field: keyof EditData[number],
    value: string
  ) => {
    setEditData((prev) => ({
      ...prev,
      [id]: { ...prev[id], [field]: value },
    }));
  };

  const handleSaveClick = () => {
    setIsConfirmModalOpen(true);
  };

  const handleConfirmUpdate = () => {
    setProducts((prev) =>
      prev.map((p) => {
        const updated = editData[p.id];
        if (!updated) return p;
        const parsed = parsePriceValue(updated.price);
        return {
          ...p,
          price: formatPriceDisplay(parsed),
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
      sku: `VEG-${Math.floor(10000 + Math.random() * 90000)}`,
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

  const handleDownloadTemplate = () => {
    const headers = "SKU,Product Name,Category,Unit,Price (£),Status\n";
    const sampleRows =
      "VEG-44771,Potatoes (Mars Piper),Onions & Potatoes,Kg,22.00,Active\n" +
      "VEG-44772,Carrots (Washed),Onions & Potatoes,Beg,29.99,Active\n" +
      "VEG-44778,Seasonal Squash (Unpriced),Mushrooms & Broccoli,Beg,0.00,Active\n";
    const blob = new Blob([headers + sampleRows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "supplier_price_list_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Price list template downloaded");
  };

  const handleProcessDailyUpload = (incomingItems: Partial<PriceListProduct>[]) => {
    const formattedIncoming: PriceListProduct[] = incomingItems.map((item, idx) => ({
      id: item.id || Date.now() + idx,
      sku: item.sku || `VEG-${Math.floor(10000 + Math.random() * 90000)}`,
      name: item.name || "Unnamed Product",
      category: item.category || "General",
      updated: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      unit: item.unit || "Kg",
      price: formatPriceDisplay(item.price),
      status: item.status || "Active",
    }));

    const { result, updatedCount, insertedCount } = batchUpsertPriceList(
      products,
      formattedIncoming,
      "sku"
    );

    setProducts(result);
    setIsBulkUploadModalOpen(false);
    setUploadedFileName(null);
    toast.success(
      `Daily price list uploaded: ${updatedCount} updated, ${insertedCount} added, ${result.length} total products in catalogue.`
    );
  };

  const handleSimulateDailyUpload = () => {
    // Example daily full list containing existing updated items, a 0.00 item, and a new product
    const dailyUploadedList: Partial<PriceListProduct>[] = [
      { sku: "VEG-44771", name: "Potatoes (Mars Piper)", category: "Onions & Potatoes", unit: "Kg", price: "£23.50", status: "Active" },
      { sku: "VEG-44772", name: "Carrots (Washed)", category: "Onions & Potatoes", unit: "Beg", price: "£28.50", status: "Active" },
      { sku: "VEG-44778", name: "Seasonal Squash (Unpriced)", category: "Mushrooms & Broccoli", unit: "Beg", price: "£0.00", status: "Active" },
      { sku: "VEG-44799", name: "Fresh Rosemary Bundles", category: "Herbs", unit: "Beg", price: "£14.50", status: "Active" },
    ];

    handleProcessDailyUpload(dailyUploadedList);
  };

  return (
    <>
      <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
        {/* ========== HEADER ========== */}
        <OrderHeader
          title="Price List"
          subtitle="Manage your complete product catalogue, pricing, and daily uploads"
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
                placeholder="Search by product name, SKU, category, or eligibility..."
                className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 font-cormorant text-base text-[#363B54] outline-none transition placeholder:text-[#9CA3AF] focus:border-forest-green focus:ring-2 focus:ring-forest-green/20"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Template Download */}
              <button
                type="button"
                onClick={handleDownloadTemplate}
                className="flex h-10 items-center gap-2 rounded-xl border border-forest-green/30 bg-white px-4 font-cormorant text-sm font-semibold text-forest-green transition hover:bg-[#E8F5EE] hover:border-forest-green cursor-pointer select-none"
              >
                <Download size={15} strokeWidth={1.7} />
                Template
              </button>

              {/* Bulk Daily Upload */}
              <button
                type="button"
                onClick={() => setIsBulkUploadModalOpen(true)}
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
                  <col className="w-[20%]" />
                  <col className="w-[16%]" />
                  <col className="w-[16%]" />
                  <col className="w-[14%]" />
                  <col className="w-[16%]" />
                  {STATUS_COLUMN_MODE !== "hidden" && <col className="w-[18%]" />}
                </colgroup>
                <thead>
                  <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                    {tableHeadings.map((heading) => (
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
                      const eligibility = getPriceEligibilityStatus(
                        isEditMode && edit ? edit.price : product.price
                      );

                      return (
                        <tr
                          key={product.id}
                          className="h-12 border-b border-[#F0F0F0] transition-colors duration-150 hover:bg-[#F9FAFB]"
                        >
                          {/* Name + SKU */}
                          <td className="max-w-48 px-4 text-center">
                            <span className="block truncate font-cormorant text-base font-medium text-[#363B54]">
                              {product.name}
                            </span>
                            <span className="block font-cormorant text-xs text-[#94A3B8]">
                              {product.sku}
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
                                <option value="Unit">Unit</option>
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
                                  placeholder="0.00"
                                  className="w-20 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-1 text-right font-cormorant text-sm font-semibold text-[#363B54] outline-none focus:border-forest-green focus:ring-2 focus:ring-forest-green/20"
                                />
                              </div>
                            ) : (
                              <div className="inline-flex flex-col items-center">
                                <span
                                  className={`font-cormorant text-base font-bold ${
                                    isPriceEligible(product.price)
                                      ? "text-[#013220]"
                                      : "text-[#94A3B8]"
                                  }`}
                                >
                                  {product.price}
                                </span>
                                {!isPriceEligible(product.price) && (
                                  <span className="font-cormorant text-[11px] text-[#DC2626]">
                                    No Compare Price
                                  </span>
                                )}
                              </div>
                            )}
                          </td>

                          {/* Status / Eligibility Column (Flexible) */}
                          {STATUS_COLUMN_MODE !== "hidden" && (
                            <td className="px-4 text-center">
                              {STATUS_COLUMN_MODE === "eligibility" ? (
                                <span
                                  title={eligibility.reason}
                                  className={`inline-flex min-w-22 items-center justify-center gap-1 rounded-full px-3 py-1 font-cormorant text-xs font-semibold select-none ${
                                    eligibility.isEligible
                                      ? "bg-[#DCFCE7] text-[#15803D] border border-[#BBF7D0]"
                                      : "bg-[#FEF2F2] text-[#B91C1C] border border-[#FECACA]"
                                  }`}
                                >
                                  {eligibility.isEligible ? (
                                    <CheckCircle2 size={12} strokeWidth={2} />
                                  ) : (
                                    <AlertCircle size={12} strokeWidth={2} />
                                  )}
                                  {eligibility.label}
                                </span>
                              ) : isEditMode && edit ? (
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
                                  className={`inline-flex min-w-17.5 items-center justify-center rounded-full px-3 py-1 font-cormorant text-xs font-semibold select-none ${
                                    product.status === "Active"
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

      {/* ========== BULK UPLOAD MODAL ========== */}
      <AnimatePresence>
        {isBulkUploadModalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-[5px] sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setIsBulkUploadModalOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-160 rounded-2xl bg-white p-6 shadow-2xl"
            >
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <h3 className="font-cormorant text-xl font-medium text-[#0A0A0A]">
                    Upload Daily Price List
                  </h3>
                  <p className="mt-1 font-cormorant text-sm text-[#64748B]">
                    Upload your complete daily catalogue. Existing products will be updated by SKU, new products added, and unpriced/£0.00 items preserved.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBulkUploadModalOpen(false)}
                  className="flex size-8 items-center justify-center rounded-full text-[#64748B] hover:bg-[#F4F4F4]"
                >
                  <X size={17} />
                </button>
              </div>

              {/* Upload Dropzone */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="mb-4 flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#E5E7EB] bg-[#F8FAFC] p-8 text-center transition hover:border-forest-green hover:bg-[#F2F7F4] cursor-pointer"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv, .xlsx, .xls"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setUploadedFileName(file.name);
                    }
                  }}
                />
                <FileSpreadsheet size={36} className="text-forest-green mb-2" />
                <p className="font-cormorant text-base font-semibold text-[#363B54]">
                  {uploadedFileName ? uploadedFileName : "Click to select or drop price list file (CSV, Excel)"}
                </p>
                <p className="mt-1 font-cormorant text-xs text-[#94A3B8]">
                  Matches items by SKU / Product Code
                </p>
              </div>

              {/* Rule Notice */}
              <div className="mb-5 rounded-xl border border-[#E0E7FF] bg-[#F5F7FF] p-3.5">
                <div className="flex items-start gap-2">
                  <HelpCircle size={16} className="text-[#3B82F6] shrink-0 mt-0.5" />
                  <div className="font-cormorant text-xs text-[#374151] space-y-1">
                    <p className="font-semibold text-[#1E40AF]">Daily Upload Rules:</p>
                    <p>• Products with price £0.00 or empty figures will be saved in your catalogue but excluded from Compare Prices.</p>
                    <p>• Existing products matched by SKU will update price and unit without creating duplicates.</p>
                    <p>• Products currently in your catalogue not in this file remain preserved.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setIsBulkUploadModalOpen(false)}
                  className="h-10 rounded-md border border-[#E5E7EB] bg-white px-5 font-cormorant text-sm text-[#363B54] hover:bg-[#F8FAFC]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSimulateDailyUpload}
                  className="h-10 rounded-md bg-forest-green hover:bg-forest-green-hover px-6 font-cormorant text-sm font-semibold text-white transition shadow-xs"
                >
                  Confirm & Process Daily List
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
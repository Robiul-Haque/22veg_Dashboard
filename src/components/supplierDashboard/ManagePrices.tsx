import { useMemo, useState } from "react";
import { Bell, Check, ChevronLeft, ChevronRight, Download, Pencil, Plus, Search, Upload } from "lucide-react";

const products = [
  {
    name: "Potatoes (Mars Piper)",
    category: "Onions & Potatoes",
    updated: "09 Feb, 2025",
    unit: "Kg",
    price: "£22.00",
    status: "Active",
  },
  {
    name: "Carrots (Washed)",
    category: "Onions & Potatoes",
    updated: "12 Feb, 2025",
    unit: "Beg",
    price: "£29.99",
    status: "Unlisted",
  },
  {
    name: "Potatoes (Peeled)",
    category: "Carrots & Parsnips",
    updated: "13 Feb, 2025",
    unit: "Kg",
    price: "£34.99",
    status: "Active",
  },
  {
    name: "Broccoli (Fresh)",
    category: "Tomatoes & Eggplants",
    updated: "14 Feb, 2025",
    unit: "Kg",
    price: "£39.99",
    status: "Unlisted",
  },
  {
    name: "Spinach (Organic)",
    category: "Bell Peppers & Zucchini",
    updated: "15 Feb, 2025",
    unit: "Beg",
    price: "£49.99",
    status: "Active",
  },
  {
    name: "Tomatoes (Ripe)",
    category: "Spinach & Kale",
    updated: "16 Feb, 2025",
    unit: "Beg",
    price: "£39.99",
    status: "Active",
  },
  {
    name: "Cucumbers (Sliced)",
    category: "Garlic & Shallots",
    updated: "17 Feb, 2025",
    unit: "Kg",
    price: "£24.99",
    status: "Active",
  },
  {
    name: "Bell Peppers (Chopped)",
    category: "Mushrooms & Broccoli",
    updated: "18 Feb, 2025",
    unit: "Beg",
    price: "£44.99",
    status: "Unlisted",
  },
  {
    name: "Zucchini (Grated)",
    category: "Cucumbers & Radishes",
    updated: "19 Feb, 2025",
    unit: "Beg",
    price: "£54.99",
    status: "Active",
  },
  {
    name: "Onions (Diced)",
    category: "Lettuce & Arugula",
    updated: "20 Feb, 2025",
    unit: "Kg",
    price: "£39.99",
    status: "Active",
  },
];

export default function ManagePrices() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(3);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editData, setEditData] = useState<{ [key: string]: { price: string; unit: string; status: string } }>({});
  const [productsState, setProductsState] = useState(products);

  const filteredProducts = useMemo(() => {
    const query = search.toLowerCase().trim();
    if (!query) return productsState;
    return productsState.filter((product) => product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query) || product.status.toLowerCase().includes(query));
  }, [search, productsState]);

  const handleToggleEditMode = () => {
    if (!isEditMode) {
      const initial: typeof editData = {};
      productsState.forEach((p) => {
        initial[p.name] = {
          price: p.price.replace("£", ""),
          unit: p.unit,
          status: p.status,
        };
      });
      setEditData(initial);
    }
    setIsEditMode(!isEditMode);
  };

  const handleEditFieldChange = (key: string, field: "price" | "unit" | "status", value: string) => {
    setEditData((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value,
      },
    }));
  };

  const handleSaveEdits = () => {
    setProductsState((prev) =>
      prev.map((p) => {
        const edit = editData[p.name];
        if (!edit) return p;
        return {
          ...p,
          price: `£${edit.price}`,
          unit: edit.unit,
          status: edit.status as "Active" | "Unlisted",
          updated: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }),
        };
      })
    );
    setIsEditMode(false);
    setEditData({});
  };

  return (
    <section className="min-h-screen w-full bg-[#FAFAFA]">
      <div className="mx-auto w-full space-y-4 sm:space-y-5">
        {/* Header */}
        <section className="flex items-center justify-between rounded-3xl bg-white px-5 py-4 sm:px-6 lg:px-7">
          <div>
            <h1 className="text-[24px] font-medium leading-9 text-[#0A0A0A] font-cormorant sm:text-[28px] md:text-[32px] md:leading-10">
              Price List
            </h1>

            <p className="mt-1.5 sm:mt-2 text-[16px] font-normal leading-6 text-[#64748B] font-cormorant">
              Manage your product catalogue and pricing
            </p>
          </div>

          <button
            type="button"
            aria-label="Notifications"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F4F4] text-[#363B54] transition hover:bg-[#EDEDED]"
          >
            <Bell size={16} strokeWidth={1.7} />
          </button>
        </section>

        {/* Content */}
        <section className="rounded-3xl bg-white p-4 sm:p-5 lg:p-6">
          {/* Toolbar */}
          <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center">
            <div className="relative min-w-0 flex-1">
              <Search
                size={15}
                strokeWidth={1.7}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#363B54]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search orders..."
                className="h-9 w-full rounded-md border border-[#E9E9E9] bg-white pl-9 pr-3 font-['Cormorant_Garamond'] text-sm text-[#363B54] outline-none transition placeholder:text-[#9A9CA7] focus:border-primary"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="flex h-9 items-center justify-center gap-2 rounded-md border border-primary bg-white px-3 font-['Cormorant_Garamond'] text-sm text-primary transition hover:bg-[#F2F7F4]"
              >
                <Download size={14} strokeWidth={1.7} />
                Template
              </button>

              <button
                type="button"
                className="flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-3 font-['Cormorant_Garamond'] text-sm text-white transition hover:bg-[#02482F]"
              >
                <Upload size={14} strokeWidth={1.7} />
                Bulk upload
                <ChevronRight size={13} strokeWidth={1.7} />
              </button>

              {/* Edit Price / Save Price Button - toggles between the two */}
              {isEditMode ? (
                <button
                  type="button"
                  onClick={handleSaveEdits}
                  className="flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-3 font-['Cormorant_Garamond'] text-sm text-white transition hover:bg-[#02482F]"
                >
                  <Check size={14} strokeWidth={1.7} />
                  Save
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleToggleEditMode}
                  className="flex h-9 items-center justify-center gap-2 rounded-md border border-[#E9E9E9] bg-white px-3 font-['Cormorant_Garamond'] text-sm text-[#363B54] transition hover:border-primary"
                >
                  <Pencil size={13} strokeWidth={1.7} />
                  Edit Price
                </button>
              )}
            </div>
          </div>

          {/* Responsive Table */}
          <div className="overflow-hidden rounded-xl border border-[#F0F0F0]">
            <div className="overflow-x-auto">
              <table className="w-full min-w-205 border-collapse">
                <thead>
                  <tr className="h-9 bg-[#F4F4F4]">
                    {["Product Name", "Category", "Last Updated", "Unit", "Current Price (£)", "Status"].map((heading) => (
                      <th
                        key={heading}
                        className="whitespace-nowrap px-4 text-center font-['Cormorant_Garamond'] text-sm font-bold leading-5 text-[#363B54]"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => {
                      const edit = editData[product.name];

                      return (
                        <tr
                          key={product.name}
                          className="h-9.5 border-t border-[#F0F0F0] transition hover:bg-[#FAFAFA]"
                        >
                          <td className="max-w-45 px-4 text-center">
                            <span className="block truncate font-['Cormorant_Garamond'] text-base font-normal leading-6 text-[#363B54]">
                              {product.name}
                            </span>
                          </td>

                          <td className="max-w-45 px-4 text-center">
                            <span className="block truncate font-['Cormorant_Garamond'] text-base font-normal leading-6 text-[#363B54]">
                              {product.category}
                            </span>
                          </td>

                          <td className="whitespace-nowrap px-4 text-center font-['Cormorant_Garamond'] text-base font-normal leading-6 text-[#363B54]">
                            {product.updated}
                          </td>

                          <td className="whitespace-nowrap px-4 text-center">
                            {isEditMode && edit ? (
                              <select
                                value={edit.unit}
                                onChange={(e) => handleEditFieldChange(product.name, "unit", e.target.value)}
                                className="rounded-md border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-1 text-sm font-['Cormorant_Garamond'] text-[#363B54] outline-none focus:border-primary"
                              >
                                <option value="Kg">Kg</option>
                                <option value="Beg">Beg</option>
                                <option value="Bag">Bag</option>
                                <option value="Unit">Unit</option>
                              </select>
                            ) : (
                              <span className="font-['Cormorant_Garamond'] text-base font-normal leading-6 text-[#363B54]">
                                {product.unit}
                              </span>
                            )}
                          </td>

                          <td className="whitespace-nowrap px-4 text-center">
                            {isEditMode && edit ? (
                              <div className="inline-flex items-center gap-0.5">
                                <span className="font-['Cormorant_Garamond'] text-base text-[#363B54]">£</span>
                                <input
                                  type="text"
                                  value={edit.price}
                                  onChange={(e) => handleEditFieldChange(product.name, "price", e.target.value)}
                                  className="w-20 rounded-md border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-1 text-right text-sm font-['Cormorant_Garamond'] text-[#363B54] outline-none focus:border-primary"
                                />
                              </div>
                            ) : (
                              <span className="font-['Cormorant_Garamond'] text-base font-normal leading-6 text-[#363B54]">
                                {product.price}
                              </span>
                            )}
                          </td>

                          <td className="px-4 text-center">
                            {isEditMode && edit ? (
                              <select
                                value={edit.status}
                                onChange={(e) => handleEditFieldChange(product.name, "status", e.target.value)}
                                className="rounded-md border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-1 text-sm font-['Cormorant_Garamond'] outline-none focus:border-primary"
                              >
                                <option value="Active">Active</option>
                                <option value="Unlisted">Unlisted</option>
                              </select>
                            ) : (
                              <span
                                className={`inline-flex min-w-15 items-center justify-center rounded-md px-3 py-1 font-['Cormorant_Garamond'] text-xs font-normal leading-4 ${product.status === "Active"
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
                        className="h-24 text-center font-['Cormorant_Garamond'] text-base text-[#8A8D9A]"
                      >
                        No products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add Product */}
          <button
            type="button"
            className="mt-3 flex h-9 items-center gap-2 rounded-md bg-primary px-4 text-[14px] font-bold leading-5 text-white font-cormorant text-center transition hover:bg-[#02482F]"
          >
            <Plus size={15} strokeWidth={2} />
            Add New Products
          </button>

          {/* Pagination */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage === 1}
              className="flex size-8 items-center justify-center rounded-full bg-[#F1F2F3] text-[#8A8D9A] transition hover:bg-[#E7E8E9] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft size={15} />
            </button>

            {[1, 2, 3, 4].map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`flex size-8 items-center justify-center rounded-full font-['Cormorant_Garamond'] text-sm transition ${currentPage === page
                  ? "bg-primary text-white"
                  : "bg-[#F1F2F3] text-[#363B54] hover:bg-[#E7E8E9]"
                  }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.min(4, page + 1))}
              disabled={currentPage === 4}
              className="flex size-8 items-center justify-center rounded-full bg-[#F1F2F3] text-[#363B54] transition hover:bg-[#E7E8E9] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronRight size={15} />
            </button>
          </div>
        </section>
      </div>
    </section>
  );
}
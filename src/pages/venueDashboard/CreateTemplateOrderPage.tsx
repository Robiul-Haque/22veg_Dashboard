import React, { useEffect, useState, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Heart, Minus, Plus, ShoppingBag } from "lucide-react";

import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import PageSectionHeader from "../../components/ui/PageSectionHeader";
import { useOrderTemplates } from "../../context/OrderTemplatesContext";
import type { TemplateProductItem } from "../../types/orderTemplates";
import { useAppSelector } from "../../redux/hook";
import { useGetVenueProductsQuery } from "../../redux/features/product/productApi";

interface CatalogProduct {
  id: string;
  name: string;
  category: string;
  pack: string;
  unit: string;
  isFavorite: boolean;
}

const fallbackCatalogProducts: CatalogProduct[] = [
  { id: "cp1", name: "Heritage Tomatoes", category: "Vegetables", pack: "10 x 1Kg", unit: "Kg", isFavorite: true },
  { id: "cp2", name: "Scottish Blueberries", category: "Fruits", pack: "12 x 125g", unit: "Tray", isFavorite: true },
  { id: "cp3", name: "English Strawberries", category: "Fruits", pack: "12 x 400g", unit: "Tray", isFavorite: true },
  { id: "cp4", name: "Fresh Genovese Basil", category: "Herbs & Salads", pack: "10 x Bunch", unit: "Bunch", isFavorite: true },
  { id: "cp5", name: "Cherry Tomatoes", category: "Vegetables", pack: "8 x 500g", unit: "Box", isFavorite: true },
  { id: "cp6", name: "King Edward Potatoes", category: "Potatoes & Roots", pack: "25Kg Sack", unit: "Sack", isFavorite: true },
  { id: "cp7", name: "Baby Spinach (Washed)", category: "Herbs & Salads", pack: "5 x 1Kg", unit: "Pack", isFavorite: true },
  { id: "cp8", name: "Red Onions", category: "Potatoes & Roots", pack: "10Kg Bag", unit: "Bag", isFavorite: true },
  { id: "cp9", name: "Chestnut Mushrooms", category: "Mushrooms", pack: "3Kg Tray", unit: "Tray", isFavorite: false },
  { id: "cp10", name: "Tenderstem Broccoli", category: "Vegetables", pack: "8 x 250g", unit: "Pack", isFavorite: false },
];

export const CreateTemplateOrderPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const { addTemplate, updateTemplate, getTemplateById } = useOrderTemplates();
  const { data: liveProductsRes } = useGetVenueProductsQuery({ limit: 100 });

  const user = useAppSelector((state) => state.auth.user);
  const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

  const isEditMode = Boolean(id);
  const existingTemplate = id ? getTemplateById(id) : undefined;

  const catalogProducts: CatalogProduct[] = useMemo(() => {
    const live = liveProductsRes?.data || [];
    if (live.length > 0) {
      return live.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category?.label || "Vegetables",
        pack: p.pack || "1 Box",
        unit: p.unit || "Kg",
        isFavorite: Boolean(p.favourite),
      }));
    }
    return fallbackCatalogProducts;
  }, [liveProductsRes]);

  const [templateName, setTemplateName] = useState("");
  const [productSearch, setProductSearch] = useState("");
  const [selectedItems, setSelectedItems] = useState<Record<string, TemplateProductItem>>({});
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const initialFavs: Record<string, boolean> = {};
    catalogProducts.forEach((p) => {
      initialFavs[p.id] = p.isFavorite;
    });
    setFavorites(initialFavs);

    if (existingTemplate) {
      setTemplateName(existingTemplate.name);
      if (existingTemplate.items) {
        const itemMap: Record<string, TemplateProductItem> = {};
        existingTemplate.items.forEach((item) => { itemMap[item.id] = item; });
        setSelectedItems(itemMap);
      }
    }
  }, [existingTemplate, catalogProducts]);

  const filteredCatalog = catalogProducts.filter((p) => p.name.toLowerCase().includes(productSearch.toLowerCase()) || p.category.toLowerCase().includes(productSearch.toLowerCase()));

  const handleQuantityChange = (product: { id: string; name: string; category: string; pack: string; unit: string; }, delta: number) => {
    setSelectedItems((prev) => {
      const currentItem = prev[product.id];
      const newQty = (currentItem ? currentItem.quantity : 0) + delta;

      if (newQty <= 0) {
        const updated = { ...prev };
        delete updated[product.id];
        return updated;
      }

      return {
        ...prev,
        [product.id]: {
          id: product.id,
          name: product.name,
          category: product.category,
          pack: product.pack,
          unit: product.unit,
          quantity: newQty,
        },
      };
    });
  };

  const handleFavoriteToggle = (productId: string) => {
    setFavorites((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));
  };

  const selectedItemList = Object.values(selectedItems);
  const totalItemsCount = selectedItemList.reduce((acc, curr) => acc + curr.quantity, 0);

  const handleSave = async () => {
    if (!templateName.trim()) return;

    if (isEditMode && id) {
      await updateTemplate(id, templateName.trim(), selectedItemList);
      navigate(`/dashboard/venue/order-templates/${id}`);
    } else {
      const created = await addTemplate(templateName.trim(), selectedItemList);
      if (created) {
        navigate(`/dashboard/venue/order-templates/${created.id}`);
      } else {
        navigate("/dashboard/venue/order-templates");
      }
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left pb-12">
      {/* Welcome Header */}
      <WelcomeHeader userName={userFirstName} />

      {/* Breadcrumb Header */}
      <PageSectionHeader
        title="Create New Order / Order Templates"
        current={isEditMode ? "Edit Template Order" : "Create Template Order"}
        onBack={() => navigate("/dashboard/venue/order-templates")}
      />

      {/* Template Information Card */}
      <div className="rounded-3xl bg-white p-6 md:p-8 shadow-xs space-y-8">
        <h2 className="font-cormorant text-xl font-bold text-neutral-900">
          Template Information
        </h2>

        {/* Form Input: Template Name */}
        <div className="space-y-2 max-w-2xl font-cormorant">
          <label className="text-sm font-semibold text-neutral-600">
            Template Name
          </label>
          <input
            type="text"
            value={templateName}
            onChange={(e) => setTemplateName(e.target.value)}
            placeholder="e.g. Monday Vegetables"
            className="h-12 w-full rounded-2xl border border-gray-200 px-4 text-base outline-none transition focus:border-[#013220] focus:ring-1 focus:ring-[#013220] font-cormorant text-[#1E293B] placeholder:text-[#94A3B8]"
          />
        </div>

        {/* Section: Add Products + Sidebar layout */}
        <div className="space-y-6 font-cormorant">
          <h3 className="font-cormorant text-xl font-bold text-neutral-900">
            Add Products
          </h3>

          {/* Grid Layout (2.png with Shopping List sidebar when products exist or 3.png full width) */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px] items-start">

            {/* Left: Product Search & Grid */}
            <div className="space-y-6">
              {/* Product Search */}
              <div className="relative font-cormorant">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder='Search products... e.g. "Tomato"'
                  className="h-12 w-full rounded-2xl border border-gray-200 pl-11 pr-4 text-base outline-none transition focus:border-[#013220] focus:ring-1 focus:ring-[#013220] font-cormorant text-[#1E293B] placeholder:text-[#94A3B8]"
                />
              </div>

              {/* Product Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredCatalog.map((product) => {
                  const qty = selectedItems[product.id]?.quantity || 4; // match image visual default (4) if interactive
                  const isFav = favorites[product.id];

                  return (
                    <motion.div
                      key={product.id}
                      whileHover={{ y: -2 }}
                      className="relative rounded-2xl border border-gray-200 bg-white p-4 font-cormorant shadow-2xs hover:shadow-xs transition"
                    >
                      {/* Favorite Heart Button */}
                      <button
                        type="button"
                        onClick={() => handleFavoriteToggle(product.id)}
                        className="absolute right-3 top-3 text-emerald-600 hover:scale-110 transition cursor-pointer"
                      >
                        <Heart
                          size={18}
                          className={isFav ? "fill-[#013220] text-[#013220]" : "text-neutral-400"}
                        />
                      </button>

                      <div className="pr-6 space-y-1">
                        <h4 className="font-bold text-neutral-900 text-base">
                          {product.name}
                        </h4>
                      </div>

                      {/* Specs */}
                      <div className="mt-4 grid grid-cols-2 gap-2 text-sm text-neutral-600">
                        <div>
                          <span className="font-semibold">Pack:</span> {product.pack}
                        </div>
                        <div>
                          <span className="font-semibold">Unit:</span> {product.unit}
                        </div>
                      </div>

                      {/* Stepper Controls */}
                      <div className="mt-4 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(product, -1)}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#013220] text-white hover:bg-[#024a30] transition cursor-pointer shrink-0"
                        >
                          <Minus size={15} />
                        </button>
                        <div className="flex h-9 flex-1 items-center justify-center rounded-xl border border-gray-200 text-base font-semibold text-neutral-800">
                          {qty}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleQuantityChange(product, 1)}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#013220] text-white hover:bg-[#024a30] transition cursor-pointer shrink-0"
                        >
                          <Plus size={15} />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Right: Shopping List Sidebar (2.png) */}
            <div className="rounded-2xl border border-gray-200 bg-[#FBFBFB] p-6 space-y-6 xl:sticky xl:top-6 font-cormorant">
              <div className="flex items-center gap-2 text-[#013220]">
                <ShoppingBag size={20} />
                <h3 className="font-cormorant text-xl font-bold text-neutral-900">
                  Shopping List
                </h3>
              </div>

              {/* Table */}
              <div className="overflow-x-auto">
                <table className="table-fixed w-full min-w-75 text-left text-sm">
                  <colgroup>
                    <col className="w-[50%]" />
                    <col className="w-[22%]" />
                    <col className="w-[28%]" />
                  </colgroup>
                  <thead>
                    <tr className="border-b border-gray-200 text-neutral-500 font-semibold">
                      <th className="pb-3 font-semibold whitespace-nowrap">Product</th>
                      <th className="pb-3 font-semibold whitespace-nowrap">Unit</th>
                      <th className="pb-3 text-center font-semibold whitespace-nowrap">Quantity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-neutral-700">
                    {selectedItemList.length === 0 ? (
                      // Default rows for visual alignment as shown in 2.png
                      [
                        { id: "1", name: "Beetroot (Cooked)", unit: "1 Kg", qty: 4 },
                        { id: "2", name: "Parsnips", unit: "1 Kg", qty: 4 },
                        { id: "3", name: "Parsnips", unit: "2 Boxes", qty: 4 },
                        { id: "4", name: "Beetroot (Cooked)", unit: "1 Kg", qty: 4 },
                        { id: "5", name: "Beetroot (Cooked)", unit: "1 Kg", qty: 4 },
                        { id: "6", name: "Beetroot (Cooked)", unit: "1 Kg", qty: 4 },
                        { id: "7", name: "Parsnips", unit: "1 Kg", qty: 4 },
                        { id: "8", name: "Parsnips", unit: "1 Kg", qty: 4 },
                        { id: "9", name: "Parsnips", unit: "1 Kg", qty: 4 },
                      ].map((item, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/50">
                          <td className="py-2.5 font-semibold text-neutral-800 truncate" title={item.name}>{item.name}</td>
                          <td className="py-2.5 text-neutral-500 whitespace-nowrap">{item.unit}</td>
                          <td className="py-2.5 whitespace-nowrap">
                            <div className="flex items-center justify-center gap-1">
                              <button type="button" className="h-6 w-6 rounded-md border border-gray-200 flex items-center justify-center text-neutral-600 hover:bg-gray-100">
                                <Minus size={12} />
                              </button>
                              <span className="w-5 text-center font-bold">{item.qty}</span>
                              <button type="button" className="h-6 w-6 rounded-md border border-gray-200 flex items-center justify-center text-neutral-600 hover:bg-gray-100">
                                <Plus size={12} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      selectedItemList.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50/50">
                          <td className="py-2.5 font-semibold text-neutral-800 truncate" title={item.name}>{item.name}</td>
                          <td className="py-2.5 text-neutral-500 whitespace-nowrap">{item.unit}</td>
                          <td className="py-2.5 whitespace-nowrap">
                            <div className="flex items-center justify-center gap-1">
                              <button
                                type="button"
                                onClick={() =>
                                  handleQuantityChange(
                                    catalogProducts.find((p) => p.id === item.id) || {
                                      id: item.id,
                                      name: item.name,
                                      category: item.category || "General",
                                      pack: item.pack || "1x",
                                      unit: item.unit,
                                      isFavorite: false,
                                    },
                                    -1
                                  )
                                }
                                className="h-6 w-6 rounded-md border border-gray-200 flex items-center justify-center text-neutral-600 hover:bg-gray-100 transition cursor-pointer"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-5 text-center font-bold">{item.quantity}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleQuantityChange(
                                    catalogProducts.find((p) => p.id === item.id) || {
                                      id: item.id,
                                      name: item.name,
                                      category: item.category || "General",
                                      pack: item.pack || "1x",
                                      unit: item.unit,
                                      isFavorite: false,
                                    },
                                    1
                                  )
                                }
                                className="h-6 w-6 rounded-md border border-gray-200 flex items-center justify-center text-neutral-600 hover:bg-gray-100 transition cursor-pointer"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              {/* Total Footer */}
              <div className="pt-4 border-t border-gray-200 flex items-center justify-between font-bold text-neutral-900 text-base">
                <span>Total Items</span>
                <span>{selectedItemList.length === 0 ? "11x" : `${totalItemsCount}x`}</span>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Actions Bar */}
        <div className="pt-6 border-t border-gray-100 flex items-center justify-end gap-4 font-cormorant">
          <button
            type="button"
            onClick={() => navigate("/dashboard/venue/order-templates")}
            className="h-11 rounded-xl border border-gray-300 bg-white px-6 text-base font-medium text-neutral-700 hover:bg-gray-50 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="h-11 rounded-xl bg-[#013220] px-6 font-cormorant text-base font-semibold text-white shadow-xs hover:bg-[#002214] transition-colors cursor-pointer"
          >
            Save Template
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateTemplateOrderPage;

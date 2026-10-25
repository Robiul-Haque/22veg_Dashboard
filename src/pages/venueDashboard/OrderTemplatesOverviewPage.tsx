import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, MoreVertical, ShoppingCart, CalendarDays, Clock3, Package, Trash2, Edit2, AlertTriangle } from "lucide-react";

import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import PageSectionHeader from "../../components/ui/PageSectionHeader";
import { useOrderTemplates } from "../../context/OrderTemplatesContext";
import type { OrderTemplate } from "../../types/orderTemplates";
import { useAppSelector } from "../../redux/hook";

export const OrderTemplatesOverviewPage: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);
  const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

  const navigate = useNavigate();
  const { templates, deleteTemplate } = useOrderTemplates();
  const [search, setSearch] = useState("");
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [deleteModalId, setDeleteModalId] = useState<string | null>(null);

  const filteredTemplates = useMemo(() => {
    return templates.filter((item) => {
      const matchName = item.name.toLowerCase().includes(search.toLowerCase());
      const matchProduct = item.products?.some((p) => p.toLowerCase().includes(search.toLowerCase()));
      return matchName || matchProduct;
    });
  }, [templates, search]);

  const handleDeleteConfirm = () => {
    if (deleteModalId) {
      deleteTemplate(deleteModalId);
      setDeleteModalId(null);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
      {/* Welcome */}
      <WelcomeHeader userName={userFirstName} />

      {/* Breadcrumb Header */}
      <PageSectionHeader
        title="Create New Order"
        current="Order Templates"
        onBack={() => navigate("/dashboard/venue/create-order")}
      />

      {/* Main Content Box */}
      <div className="space-y-8 rounded-3xl bg-white p-6 shadow-sm">
        {/* Controls: Search + Create Button */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-xl">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder='Search products... e.g. "Tomato"'
              className="h-12 w-full rounded-2xl border border-gray-200 pl-11 pr-4 font-cormorant text-base text-[#1E293B] outline-none transition focus:border-[#013220] focus:ring-1 focus:ring-[#013220] placeholder:text-[#94A3B8]"
            />
          </div>

          <button
            type="button"
            onClick={() => navigate("/dashboard/venue/order-templates/create")}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#013220] px-6 font-cormorant text-base font-semibold text-white shadow-xs transition-colors hover:bg-[#002214] cursor-pointer shrink-0"
          >
            <Plus size={18} />
            Create Template Order
          </button>
        </div>

        {/* Templates Grid */}
        {filteredTemplates.length === 0 ? (
          <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 p-8 text-center font-cormorant">
            <Package size={40} className="mb-3 text-neutral-300" />
            <h3 className="font-cormorant text-xl font-semibold text-neutral-800">
              {search ? "No matching templates found" : "No order templates yet"}
            </h3>
            <p className="mt-1 font-cormorant text-base text-neutral-500">
              {search
                ? "Try searching with a different product or template name."
                : "Create custom template for your recurring orders."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                isMenuOpen={activeMenuId === template.id}
                onToggleMenu={(e) => {
                  e.stopPropagation();
                  setActiveMenuId(activeMenuId === template.id ? null : template.id);
                }}
                onEdit={() => {
                  setActiveMenuId(null);
                  navigate(`/dashboard/venue/order-templates/edit/${template.id}`);
                }}
                onDelete={() => {
                  setActiveMenuId(null);
                  setDeleteModalId(template.id);
                }}
                onViewDetails={() => {
                  navigate(`/dashboard/venue/order-templates/${template.id}`);
                }}
                onOrderNow={() => {
                  try {
                    const cartItems = (template.items || []).map((it, idx) => ({
                      id: it.id || String(idx + 1),
                      product: {
                        id: it.id || String(idx + 1),
                        name: it.name,
                        unit: it.pack || it.unit || "1 Box",
                        price: 4.5,
                      },
                      name: it.name,
                      unit: it.pack || it.unit || "1 Box",
                      quantity: it.quantity || 1,
                    }));
                    sessionStorage.setItem("venue_active_cart", JSON.stringify(cartItems));
                  } catch (_) {}
                  navigate("/dashboard/venue/confirm");
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteModalId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs font-cormorant">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >
              <div className="flex items-center gap-3 text-red-600">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50">
                  <AlertTriangle size={20} />
                </div>
                <h3 className="font-cormorant text-2xl font-bold text-neutral-900">
                  Delete Template
                </h3>
              </div>
              <p className="mt-3 font-cormorant text-base text-neutral-600">
                Are you sure you want to delete this template? This action cannot be undone.
              </p>
              <div className="mt-6 flex items-center justify-end gap-3 font-cormorant">
                <button
                  type="button"
                  onClick={() => setDeleteModalId(null)}
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-base font-medium text-neutral-700 hover:bg-gray-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDeleteConfirm}
                  className="rounded-xl bg-red-600 px-4 py-2.5 text-base font-medium text-white hover:bg-red-700 transition cursor-pointer"
                >
                  Delete Template
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

interface TemplateCardProps {
  template: OrderTemplate;
  isMenuOpen: boolean;
  onToggleMenu: (e: React.MouseEvent) => void;
  onEdit: () => void;
  onDelete: () => void;
  onViewDetails: () => void;
  onOrderNow: () => void;
}

const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  isMenuOpen,
  onToggleMenu,
  onEdit,
  onDelete,
  onViewDetails,
  onOrderNow,
}) => {
  const [showAll, setShowAll] = useState(false);
  const rawItems = (template.items && template.items.length > 0)
    ? template.items
    : (template.products ?? []);

  const products: string[] = rawItems.map((item: any) => {
    if (typeof item === "string") return item;
    const unitOrPack = item.pack || item.unit || "Unit";
    const qty = item.quantity ?? 1;
    return `${item.name} - ${unitOrPack} - ${qty}`;
  });

  const visibleProducts = showAll ? products : products.slice(0, 3);
  const remainingCount = products.length - 3;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      onClick={onViewDetails}
      className="relative flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md cursor-pointer font-cormorant"
    >
      <div>
        {/* Card Header: Title + 3 dots */}
        <div className="flex items-start justify-between">
          <h3 className="font-cormorant text-xl font-bold text-neutral-900 hover:text-[#013220] transition-colors">
            {template.name}
          </h3>

          <div className="relative">
            <button
              type="button"
              onClick={onToggleMenu}
              className="rounded-lg p-1.5 text-neutral-500 hover:bg-gray-100 hover:text-neutral-800 transition cursor-pointer"
              aria-label="More options"
            >
              <MoreVertical size={18} />
            </button>

            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -5 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-8 z-30 w-36 overflow-hidden rounded-xl border border-gray-100 bg-white p-1.5 shadow-xl font-cormorant text-base"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={onEdit}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-medium text-neutral-700 hover:bg-gray-50 transition cursor-pointer"
                  >
                    <Edit2 size={14} />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={onDelete}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left font-medium text-red-600 hover:bg-red-50 transition cursor-pointer"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Info Rows */}
        <div className="mt-4 space-y-2.5 font-cormorant text-sm text-neutral-600">
          <div className="flex items-center gap-2">
            <ShoppingCart size={15} className="text-[#013220] shrink-0" />
            <span>Products: {template.productCount ?? products.length}</span>
          </div>

          <div className="flex items-center gap-2">
            <CalendarDays size={15} className="text-[#013220] shrink-0" />
            <span>Created: {template.createdAt}</span>
          </div>

          <div className="flex items-center gap-2">
            <Clock3 size={15} className="text-[#013220] shrink-0" />
            <span>Last Used: {template.lastUsed}</span>
          </div>
        </div>

        {/* Product Items Box */}
        <div className="mt-5 rounded-xl bg-[#F8F9FA] p-4 font-cormorant text-sm text-neutral-700">
          <div className="space-y-1.5">
            {visibleProducts.map((pName, idx) => (
              <p key={idx} className="line-clamp-1 font-medium text-neutral-700">
                {pName}
              </p>
            ))}

            {remainingCount > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAll(!showAll);
                }}
                className="mt-1 font-semibold text-[#013220] hover:underline cursor-pointer"
              >
                {showAll ? "Show Less" : `+ ${remainingCount} More`}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Order Now Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 450, damping: 18 }}
        onClick={(e) => {
          e.stopPropagation();
          onOrderNow();
        }}
        className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#013220] font-cormorant text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#002214] cursor-pointer"
      >
        <ShoppingCart size={16} />
        Order Now
      </motion.button>
    </motion.div>
  );
};

export default OrderTemplatesOverviewPage;

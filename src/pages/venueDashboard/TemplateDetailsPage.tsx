import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Clock3, ShoppingCart, Edit2, Trash2, AlertTriangle } from "lucide-react";

import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import PageSectionHeader from "../../components/ui/PageSectionHeader";
import { useOrderTemplates } from "../../context/OrderTemplatesContext";
import { useAppSelector } from "../../redux/hook";
import { useGetOrderTemplateByIdQuery } from "../../redux/features/template/templateApi";

export const TemplateDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getTemplateById, deleteTemplate } = useOrderTemplates();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const user = useAppSelector((state) => state.auth.user);
  const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

  const contextTemplate = id ? getTemplateById(id) : undefined;
  const { data: apiResponse, isLoading } = useGetOrderTemplateByIdQuery(id || '', { skip: !id || Boolean(contextTemplate) });

  const displayTemplate = contextTemplate || (apiResponse?.data ? {
    id: apiResponse.data.id,
    name: apiResponse.data.name,
    productCount: apiResponse.data.items?.length || apiResponse.data.itemsCount || 0,
    createdAt: new Date(apiResponse.data.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
    lastUsed: "Recently",
    products: (apiResponse.data.items || []).map((i) => i.name),
    items: (apiResponse.data.items || []).map((it, idx) => ({
      id: it.id || `item-${idx}`,
      name: it.name,
      category: it.category,
      pack: it.pack,
      unit: it.unit || "Kg",
      quantity: it.quantity,
    })),
  } : undefined);

  const handleDelete = async () => {
    if (id) await deleteTemplate(id);
    navigate("/dashboard/venue/order-templates");
  };

  if (isLoading) {
    return (
      <div className="space-y-4 sm:space-y-6 font-cormorant text-left pb-12">
        <WelcomeHeader userName={userFirstName} />
        <div className="rounded-3xl bg-white p-8 text-center text-gray-500">
          Loading template details...
        </div>
      </div>
    );
  }

  if (!displayTemplate) {
    return (
      <div className="space-y-4 sm:space-y-6 font-cormorant text-left pb-12">
        <WelcomeHeader userName={userFirstName} />
        <PageSectionHeader
          title="Create New Order"
          current="Template Not Found"
          onBack={() => navigate("/dashboard/venue/order-templates")}
        />
        <div className="rounded-3xl bg-white p-8 text-center text-gray-500">
          Template could not be found or was deleted.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left pb-12">
      {/* Welcome Header */}
      <WelcomeHeader userName={userFirstName} />

      {/* Breadcrumb Header */}
      <PageSectionHeader
        title="Create New Order"
        current="Template Order Details & Edit"
        onBack={() => navigate("/dashboard/venue/order-templates")}
      />

      {/* Main Container */}
      <div className="space-y-8 rounded-3xl bg-white p-6 md:p-8 shadow-xs">
        {/* Title */}
        <h2 className="font-cormorant text-2xl font-bold text-neutral-900">
          Order Template Details
        </h2>

        {/* Info Stats Card */}
        <div className="rounded-2xl border border-gray-100 bg-[#FBFBFB] p-6 font-cormorant">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {/* Created Date */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-neutral-500">
                <CalendarDays size={16} className="text-[#013220]" />
                <span>Created Date</span>
              </div>
              <p className="text-base font-bold text-neutral-900">
                {displayTemplate.createdAt}
              </p>
            </div>

            {/* Last Used */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-neutral-500">
                <Clock3 size={16} className="text-[#013220]" />
                <span>Last Used</span>
              </div>
              <p className="text-base font-bold text-neutral-900">
                {displayTemplate.lastUsed}
              </p>
            </div>

            {/* Total Products */}
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-neutral-500">
                <ShoppingCart size={16} className="text-[#013220]" />
                <span>Total Products</span>
              </div>
              <p className="text-base font-bold text-neutral-900">
                {displayTemplate.productCount || displayTemplate.items?.length || 8}
              </p>
            </div>
          </div>
        </div>

        {/* Product List Section */}
        <div className="space-y-4 font-cormorant">
          <h3 className="font-cormorant text-xl font-bold text-neutral-900">
            Product List
          </h3>

          <div className="overflow-hidden rounded-2xl border border-gray-100 font-cormorant">
            <div className="overflow-x-auto">
              <table className="table-fixed w-full min-w-125 text-left text-sm sm:text-base">
                <colgroup>
                  <col className="w-[50%]" />
                  <col className="w-[25%]" />
                  <col className="w-[25%]" />
                </colgroup>
                <thead>
                  <tr className="border-b border-gray-100 bg-[#FBFBFB] text-neutral-500 font-semibold text-sm">
                    <th className="px-6 py-3.5 whitespace-nowrap">Product</th>
                    <th className="px-6 py-3.5 whitespace-nowrap">Unit</th>
                    <th className="px-6 py-3.5 text-right sm:text-left whitespace-nowrap">
                      Default Quantity
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-neutral-700 font-cormorant">
                  {displayTemplate.items?.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition text-sm sm:text-base">
                      <td className="px-6 py-4 font-semibold text-neutral-900 truncate" title={item.name}>
                        {item.name}
                      </td>
                      <td className="px-6 py-4 text-neutral-500 whitespace-nowrap">{item.unit}</td>
                      <td className="px-6 py-4 font-bold text-neutral-900 text-right sm:text-left whitespace-nowrap">
                        {item.quantity}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Bottom Actions Row */}
        <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-end gap-3 font-cormorant">
          <button
            type="button"
            onClick={() => {
              try {
                const cartItems = (displayTemplate.items || []).map((it, idx) => ({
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
              navigate("/dashboard/venue/compare-supplier");
            }}
            className="flex h-11 items-center gap-2 rounded-xl bg-[#013220] px-6 font-cormorant text-base font-semibold text-white shadow-xs hover:bg-[#002214] transition-colors cursor-pointer"
          >
            <ShoppingCart size={16} />
            Compare Prices
          </button>

          <button
            type="button"
            onClick={() => navigate(`/dashboard/venue/order-templates/edit/${displayTemplate.id}`)}
            className="flex h-11 items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 text-base font-medium text-neutral-700 hover:bg-gray-50 transition-colors cursor-pointer font-cormorant"
          >
            <Edit2 size={16} />
            Edit Template
          </button>

          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="flex h-11 items-center gap-2 rounded-xl border border-red-200 bg-white px-6 text-base font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer font-cormorant"
          >
            <Trash2 size={16} />
            Delete Template
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs font-cormorant">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl font-cormorant"
            >
              <div className="flex items-center gap-3 text-red-600">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50">
                  <AlertTriangle size={20} />
                </div>
                <h3 className="font-cormorant text-2xl font-bold text-neutral-900">
                  Delete Template
                </h3>
              </div>
              <p className="mt-3 text-base text-neutral-600 font-cormorant">
                Are you sure you want to delete "{displayTemplate.name}"? This action cannot be undone.
              </p>
              <div className="mt-6 flex items-center justify-end gap-3 font-cormorant">
                <button
                  type="button"
                  onClick={() => setShowDeleteModal(false)}
                  className="rounded-xl border border-gray-200 px-4 py-2.5 text-base font-medium text-neutral-700 hover:bg-gray-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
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

export default TemplateDetailsPage;

import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays, Clock3, ShoppingCart, Edit2, Trash2, AlertTriangle } from "lucide-react";

import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import PageSectionHeader from "../../components/ui/PageSectionHeader";
import { useOrderTemplates } from "../../context/OrderTemplatesContext";

export const TemplateDetailsPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { getTemplateById, deleteTemplate } = useOrderTemplates();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const template = id ? getTemplateById(id) : undefined;

  const displayTemplate = template || {
    id: id || "1",
    name: "Monday Vegetables",
    productCount: 8,
    createdAt: "12 June 2026",
    lastUsed: "2 Days Ago",
    products: ["Tomatoes", "Onions", "Potatoes", "Carrots", "Lettuce", "Peppers", "Cucumbers", "Spinach"],
    items: [
      { id: "p1", name: "Tomatoes", unit: "KG", quantity: 10 },
      { id: "p2", name: "Onions", unit: "KG", quantity: 5 },
      { id: "p3", name: "Potatoes", unit: "KG", quantity: 20 },
      { id: "p4", name: "Carrots", unit: "KG", quantity: 8 },
      { id: "p5", name: "Lettuce", unit: "Head", quantity: 12 },
      { id: "p6", name: "Peppers", unit: "KG", quantity: 6 },
      { id: "p7", name: "Cucumbers", unit: "KG", quantity: 7 },
      { id: "p8", name: "Spinach", unit: "KG", quantity: 4 },
    ],
  };

  const handleDelete = () => {
    if (id) deleteTemplate(id);
    navigate("/dashboard/venue/order-templates");
  };

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left pb-12">
      {/* Welcome Header */}
      <WelcomeHeader userName="Sarah" onNotification={() => { }} />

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
              <table className="w-full text-left text-sm sm:text-base">
                <thead>
                  <tr className="border-b border-gray-100 bg-[#FBFBFB] text-neutral-500 font-semibold text-sm">
                    <th className="px-6 py-3.5">Product</th>
                    <th className="px-6 py-3.5">Unit</th>
                    <th className="px-6 py-3.5 text-right sm:text-left">
                      Default Quantity
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-neutral-700 font-cormorant">
                  {displayTemplate.items?.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition text-sm sm:text-base">
                      <td className="px-6 py-4 font-semibold text-neutral-900">
                        {item.name}
                      </td>
                      <td className="px-6 py-4 text-neutral-500">{item.unit}</td>
                      <td className="px-6 py-4 font-bold text-neutral-900 text-right sm:text-left">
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
          <motion.button
            type="button"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 450, damping: 18 }}
            onClick={() => navigate("/dashboard/venue/compare-supplier")}
            className="flex h-11 items-center gap-2 rounded-xl bg-[#013220] px-6 font-cormorant text-base font-semibold text-white shadow-xs hover:bg-[#002214] transition cursor-pointer"
          >
            <ShoppingCart size={16} />
            Compare Prices
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate(`/dashboard/venue/order-templates/edit/${displayTemplate.id}`)}
            className="flex h-11 items-center gap-2 rounded-xl border border-gray-300 bg-white px-6 text-base font-medium text-neutral-700 hover:bg-gray-50 transition cursor-pointer font-cormorant"
          >
            <Edit2 size={16} />
            Edit Template
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowDeleteModal(true)}
            className="flex h-11 items-center gap-2 rounded-xl border border-red-200 bg-white px-6 text-base font-medium text-red-600 hover:bg-red-50 transition cursor-pointer font-cormorant"
          >
            <Trash2 size={16} />
            Delete Template
          </motion.button>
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

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertCircle, Bell, FileText } from 'lucide-react';
import type { SupplierOrder, TabType } from '../../types/supplierOrder';
import { cn } from '../../lib/cn';

interface SupplierOrderDetailProps {
  order: SupplierOrder;
  currentTab?: TabType;
  onBack: () => void;
}

export const SupplierOrderDetail: React.FC<SupplierOrderDetailProps> = ({ order, currentTab = 'Placed in the last 24hrs', onBack }) => {
  const navigate = useNavigate();

  const getBadgeStyle = (status: string) => {
    switch (status) {
      case 'Placed in the last 24hrs':
        return 'bg-[rgba(217,119,6,0.17)] text-[#D97706]';
      case 'Delivered':
        return 'bg-[#E8F5EE] text-[#013220] border border-[#013220]/20';
      case 'Credit Requested':
        return 'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]';
      default:
        return 'bg-[#E6F4EA] text-[#013220] border border-[#A7F3D0]';
    }
  };

  const formattedTabName = currentTab === 'All Order History' ? 'All Orders' : currentTab;
  const isCreditRequested = order.status === 'Credit Requested' || currentTab === 'Credit Requested';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="space-y-6 font-cormorant text-left"
    >
      {/* SECTION 1: HEADER CARD */}
      <section className="relative flex flex-row items-center justify-between rounded-3xl bg-white p-5 sm:p-7 border border-[#F4F4F4] shadow-xs text-left font-cormorant">
        <div className="pr-12 sm:pr-0">
          <h1 className="font-cormorant text-[24px] sm:text-[32px] md:text-[36px] font-medium leading-tight text-[#0A0A0A]">
            Orders
          </h1>
          <p className="mt-1 font-cormorant text-sm sm:text-base text-[#64748B]">
            Manage orders from your clients
          </p>
        </div>

        {/* Notification Bell Button (Absolute top-right on Mobile, Inline on Desktop) */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 600, damping: 15 }}
          onClick={() => navigate('/dashboard/supplier/settings/help')}
          className="absolute top-5 right-5 sm:relative sm:top-auto sm:right-auto w-9 h-9 sm:w-10.5 sm:h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-forest-green hover:border-forest-green/30 transition shadow-xs cursor-pointer shrink-0"
          aria-label="Notifications"
        >
          <Bell className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#013220]" />
          <span className="absolute top-2 sm:top-2.5 right-2 sm:right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />
        </motion.button>
      </section>

      <section className="bg-white rounded-3xl p-4 sm:p-6 flex flex-col gap-6 border border-[#F4F4F4] shadow-xs">
        {/* Breadcrumb Navigation Bar */}
        <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-[#F6F7F4] hover:bg-[#EAECE9] border border-[#E0E2DF] flex items-center justify-center text-[#013220] transition cursor-pointer shrink-0"
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4" />
          </motion.button>
          <div className="font-cormorant text-sm sm:text-base text-[#64748B] flex items-center gap-1.5 flex-wrap">
            <button onClick={onBack} className="hover:text-[#013220] transition cursor-pointer">
              Orders
            </button>
            <span>/</span>
            <span className="text-[#0A0A0A] font-medium">
              {formattedTabName} Order Details
            </span>
          </div>
        </div>
        {/* Order Main Title & Status Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-4">
          <div>
            <h2 className="font-cormorant text-3xl sm:text-4xl font-semibold text-[#0A0A0A] tracking-tight">
              Order {order.orderNumber}
            </h2>
            <p className="font-cormorant text-base text-[#64748B] mt-1">
              Placed on {order.placedDate} • {order.client.name}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto flex-wrap">
            {isCreditRequested && (
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: "spring", stiffness: 450, damping: 18 }}
                type="button"
                onClick={() => navigate("/dashboard/supplier/credit-requests")}
                className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-[#013220] hover:bg-[#002214] text-white font-cormorant text-sm font-semibold transition-all shadow-xs cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Review Credit Request
              </motion.button>
            )}

            <span className={cn("inline-flex h-10 items-center justify-start gap-2 overflow-hidden rounded-xl px-7.25 py-1", "font-cormorant text-base font-semibold leading-4 select-none", getBadgeStyle(order.status))}>
              {order.status}
            </span>
          </div>
        </div>

        {/* 2-Column Grid (Items breakdown on left, Client & Delivery info on right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-2">
          {/* Left Column: Items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="font-cormorant text-2xl font-medium text-[#0A0A0A]">
              Items
            </h3>

            <div className="flex flex-col gap-3">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#F6F7F4] border border-[#EAECE9] rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 hover:border-[#D1D5DB] transition"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="font-cormorant text-lg font-medium text-[#0A0A0A]">
                      {item.name}
                    </span>
                    <span className="font-cormorant text-sm text-[#64748B]">
                      {item.quantityDescription}
                    </span>
                  </div>
                  <span className="font-cormorant text-lg font-medium text-[#0A0A0A]">
                    £{item.totalPrice.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Client & Delivery */}
          <div className="flex flex-col gap-6">
            {/* Client Section */}
            <div className="flex flex-col gap-3">
              <h3 className="font-cormorant text-2xl font-medium text-[#0A0A0A]">
                Client
              </h3>

              <div className="bg-[#F6F7F4] border border-[#EAECE9] rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
                <div>
                  <span className="font-cormorant text-xs text-[#94A3B8] font-medium uppercase tracking-wider block mb-0.5">
                    Name
                  </span>
                  <span className="font-cormorant text-lg font-medium text-[#0A0A0A]">
                    {order.client.name}
                  </span>
                </div>

                <div>
                  <span className="font-cormorant text-xs text-[#94A3B8] font-medium uppercase tracking-wider block mb-0.5">
                    Address
                  </span>
                  <span className="font-cormorant text-base text-[#334155] leading-relaxed block">
                    {order.client.address}
                  </span>
                </div>

                <div>
                  <span className="font-cormorant text-xs text-[#94A3B8] font-medium uppercase tracking-wider block mb-0.5">
                    Phone
                  </span>
                  <span className="font-cormorant text-base text-[#334155] block">
                    {order.client.phone}
                  </span>
                </div>
              </div>
            </div>

            {/* Delivery Section */}
            <div className="flex flex-col gap-3">
              <h3 className="font-cormorant text-2xl font-medium text-[#0A0A0A]">
                Delivery
              </h3>

              <div className="bg-[#F6F7F4] border border-[#EAECE9] rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="font-cormorant text-xs text-[#94A3B8] font-medium uppercase tracking-wider block mb-0.5">
                      Date
                    </span>
                    <span className="font-cormorant text-base font-medium text-[#0A0A0A]">
                      {order.delivery.date}
                    </span>
                  </div>
                  <div>
                    <span className="font-cormorant text-xs text-[#94A3B8] font-medium uppercase tracking-wider block mb-0.5">
                      Time
                    </span>
                    <span className="font-cormorant text-base font-medium text-[#0A0A0A]">
                      {order.delivery.time}
                    </span>
                  </div>
                </div>

                <div>
                  <span className="font-cormorant text-xs text-[#94A3B8] font-medium uppercase tracking-wider block mb-0.5">
                    Address
                  </span>
                  <span className="font-cormorant text-base text-[#334155] leading-relaxed block">
                    {order.delivery.address}
                  </span>
                </div>

                <div>
                  <span className="font-cormorant text-xs text-[#94A3B8] font-medium uppercase tracking-wider block mb-0.5">
                    Notes
                  </span>
                  <span className="font-cormorant text-base text-[#334155] block">
                    {order.delivery.notes}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Total Price Section */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-2">
          <span className="font-cormorant text-2xl font-medium text-[#0A0A0A]">
            Total
          </span>
          <span className="font-cormorant text-3xl sm:text-4xl font-bold text-[#013220]">
            £{order.totalPrice.toFixed(2)}
          </span>
        </div>

        {/* Credit Requested Banner */}
        {isCreditRequested ? (
          <div className="mt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl bg-[#FCEAEB] p-5 border border-[#F3ADAF]">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-[#E03137] shrink-0 mt-0.5" />
              <div>
                <p className="font-cormorant text-lg font-semibold text-[#991B1B]">
                  Credit Requested by Client
                </p>
                <p className="font-cormorant text-sm text-[#7F1D1D] mt-0.5">
                  {order.statusNote || "Client venue has requested a credit adjustment for this order. Click to review and approve or reject the request."}
                </p>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => navigate("/dashboard/supplier/credit-requests")}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#E03137] hover:bg-[#C5282E] text-white font-cormorant text-sm font-semibold transition shadow-xs cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Review Credit Request
            </motion.button>
          </div>
        ) : (
          /* Bottom Alert Banner */
          <div className="mt-2 flex h-14.5 w-full flex-col items-center justify-center gap-4 rounded-lg bg-[#FEFCE8] p-6 outline-1 -outline-offset-1 outline-[#FEF08A]">
            <div className="flex w-full items-start justify-start gap-3">
              <div className="flex h-5.5 w-5 shrink-0 flex-col items-start justify-start">
                <AlertCircle className="h-5 w-5 text-[#CA8A04]" />
              </div>

              <p className="flex flex-col justify-center font-['Segoe_UI'] text-sm font-normal leading-5 text-[#854D0E]">
                {order.statusNote || `Order placed at ${order.placedTime || ""} on ${order.placedDate || ""}, please review the details and get ready for delivery.`}
              </p>
            </div>
          </div>
        )}
      </section>
    </motion.div>
  );
};

export default SupplierOrderDetail;
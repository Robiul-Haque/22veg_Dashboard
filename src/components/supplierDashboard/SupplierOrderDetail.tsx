import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import type { SupplierOrder, TabType } from '../../types/supplierOrder';
import { cn } from '../../lib/cn';

interface SupplierOrderDetailProps {
  order: SupplierOrder;
  currentTab?: TabType;
  onBack: () => void;
}

export const SupplierOrderDetail: React.FC<SupplierOrderDetailProps> = ({
  order,
  currentTab = 'Placed in the last 24hrs',
  onBack,
}) => {
  const getBadgeStyle = (status: string) => {
    switch (status) {
      case 'Placed in the last 24hrs':
        return 'bg-[#E6F4EA] text-[#013220] border border-[#A7F3D0]';
      case 'Delivery soon':
        return 'bg-[#E0F2F1] text-[#004D40] border border-[#B2DFDB]';
      case 'Delivered':
        return 'bg-[#F0FDF4] text-[#16A34A] border border-[#86EFAC]';
      case 'Credit Requested':
        return 'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA]';
      default:
        return 'bg-[#E6F4EA] text-[#013220] border border-[#A7F3D0]';
    }
  };

  const formattedTabName = currentTab === 'All Order History' 
    ? 'All Orders' 
    : currentTab;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="space-y-6 font-cormorant text-left"
    >
      {/* ========== SECTION 1: HEADER CARD ========== */}
      <section className="flex items-center justify-between rounded-3xl bg-white p-6 sm:p-7 border border-[#F4F4F4] shadow-xs">
        <div>
          <h1 className="font-cormorant text-[28px] sm:text-[32px] md:text-[36px] font-medium leading-tight text-[#0A0A0A]">
            Orders
          </h1>
          <p className="mt-1 font-cormorant text-base text-[#64748B]">
            Manage orders from your clients
          </p>
        </div>

        <button
          onClick={onBack}
          className="relative w-10.5 h-10.5 rounded-full border border-[#F4F4F4] bg-white flex items-center justify-center text-forest-green hover:bg-[#F6F7F4] hover:border-forest-green/30 transition shadow-xs cursor-pointer shrink-0"
          aria-label="Back to orders"
        >
          <ArrowLeft className="w-5 h-5 text-[#013220]" />
        </button>
      </section>

      {/* ========== SECTION 2: CONTENT CARD ========== */}
      <section className="bg-white rounded-3xl p-6 sm:p-6 flex flex-col gap-6 border border-[#F4F4F4] shadow-xs">
        {/* Breadcrumb Navigation Bar */}
        <div className="flex items-center gap-3">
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

          <div className="self-start sm:self-auto">
            <span className={cn(
              "px-4 py-1.5 rounded-full font-cormorant text-sm sm:text-base font-medium inline-block select-none",
              getBadgeStyle(order.status)
            )}>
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

        {/* Bottom Alert Banner */}
        <div className="bg-[#FFFDF3] border border-[#FDE68A] rounded-2xl p-4 flex items-center gap-3.5 mt-2">
          <AlertCircle className="w-5 h-5 text-[#D97706] shrink-0" />
          <p className="font-cormorant text-sm sm:text-base text-[#B45309] leading-tight">
            {order.statusNote || `Order placed on ${order.placedDate}, please review details.`}
          </p>
        </div>
      </section>
    </motion.div>
  );
};

export default SupplierOrderDetail;

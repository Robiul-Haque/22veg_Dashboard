import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Order } from './OrderRow';
import { RateOrderModal } from './orders/RateOrderModal';
import { ReportIssueModal } from './orders/ReportIssueModal';

interface OrderDetailViewProps {
  order: Order;
  onBack: () => void;
  onConfirm: (id: string) => void;
}

export const OrderDetailView: React.FC<OrderDetailViewProps> = ({ order, onBack, onConfirm }) => {
  const { id, date, supplierName, price, status } = order;
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const isConfirm = status === 'confirm';
  const isPending = status === 'pending';
  const isAwaiting = status === 'awaiting_confirmation';
  const isCancelled = status === 'cancelled';
  const isDeliveryDone = status === 'delivery_done';

  // Helper to generate dynamic items that sum up exactly to the order's price
  const getItemsForOrder = () => {
    // If it matches the screenshot exactly, return screenshot items
    if (id === '#1200' || id === '#72648252') {
      return [
        { name: 'Tomatoes', qty: 10, unitPrice: 2.50, total: 25.00 },
        { name: 'Carrots', qty: 5, unitPrice: 1.80, total: 9.00 },
        { name: 'Lettuce', qty: 8, unitPrice: 1.20, total: 9.60 },
        { name: 'Potatoes', qty: 15, unitPrice: 1.50, total: 22.50 },
      ];
    }

    // Default generator
    const baseItems = [
      { name: 'Tomatoes', price: 2.50 },
      { name: 'Carrots', price: 1.80 },
      { name: 'Lettuce', price: 1.20 },
      { name: 'Potatoes', price: 1.50 },
      { name: 'Onions', price: 1.10 },
      { name: 'Cucumbers', price: 1.60 },
    ];

    const items = [];
    let remainingPrice = price;
    const count = order.itemsCount;
    let remainingCount = count;
    const numTypes = Math.min(4, count);

    for (let i = 0; i < numTypes && remainingCount > 0; i++) {
      const isLast = i === numTypes - 1 || remainingCount <= numTypes - i;
      const baseItem = baseItems[i % baseItems.length];

      const itemQty = !isLast
        ? Math.max(1, Math.floor(remainingCount / (numTypes - i)))
        : remainingCount;

      const calculatedPrice = Number((remainingPrice * (itemQty / remainingCount)).toFixed(2));
      const itemPriceTotal = !isLast
        ? (calculatedPrice <= 0 ? 0.50 * itemQty : calculatedPrice)
        : Number(remainingPrice.toFixed(2));

      const unitPrice = Number((itemPriceTotal / itemQty).toFixed(2));

      items.push({
        name: baseItem.name,
        qty: itemQty,
        unitPrice: unitPrice,
        total: itemPriceTotal
      });

      remainingCount -= itemQty;
      remainingPrice -= itemPriceTotal;
    }

    return items;
  };

  const items = getItemsForOrder();
  const calculatedTotal = items.reduce((acc, curr) => acc + curr.total, 0);
  const displayTotal = id === '#1200' ? 145.50 : calculatedTotal > 0 ? calculatedTotal : price;

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Back Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 600, damping: 15 }}
        onClick={onBack}
        className="flex items-center gap-2 text-neutral-gray hover:text-neutral-dark transition font-semibold text-sm self-start cursor-pointer group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
        <span>Back to Orders</span>
      </motion.button>

      {/* Main Order Details Card */}
      <div className="bg-white rounded-[24px] p-6 sm:p-6 flex flex-col gap-6">

        {/* Header section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
                Order {id}
              </h2>
              {/* Badge */}
              {isConfirm ? (
                <span className="bg-[#FEF3C7] text-[#D97706] border border-[#FDE047] text-xs font-semibold px-3 py-1 rounded-full select-none">
                  Confirmation Needed
                </span>
              ) : isPending ? (
                <span className="bg-[#FEF9C3] text-[#854D0E] border border-[#FEF08A] text-xs font-semibold px-3 py-1 rounded-full select-none capitalize">
                  Pending
                </span>
              ) : isAwaiting ? (
                <span className="bg-[#FEF3C7] text-[#D97706] border border-[#FDE047] text-xs font-semibold px-3 py-1 rounded-full select-none">
                  Awaiting Confirmation
                </span>
              ) : isCancelled ? (
                <span className="bg-[#FEF2F2] text-[#EF4444] border border-[#FEE2E2] text-xs font-semibold px-3 py-1 rounded-full select-none">
                  Cancelled
                </span>
              ) : isDeliveryDone ? (
                <span className="bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] text-xs font-semibold px-3 py-1 rounded-full select-none">
                  Delivery Done
                </span>
              ) : (
                <span className="bg-[#EFF6FF] text-[#1E40AF] border border-[#DBEAFE] text-xs font-semibold px-3 py-1 rounded-full select-none capitalize">
                  Confirmed
                </span>
              )}
            </div>
            <p className="text-sm text-neutral-gray font-medium">
              Placed on {date} - {supplierName}
            </p>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Items */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h3 className="text-xl font-bold text-neutral-dark font-cormorant tracking-tight border-b border-gray-50 pb-2">
              Items
            </h3>
            <div className="flex flex-col gap-3">
              {items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#F9FAFB] border border-[#F4F4F4] rounded-[12px] p-6 flex items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-bold text-neutral-dark text-sm sm:text-base">
                      {item.name}
                    </span>
                    <span className="text-xs text-neutral-gray font-medium">
                      {item.qty} × £{item.unitPrice.toFixed(2)}
                    </span>
                  </div>
                  <span className="font-bold text-neutral-dark text-sm sm:text-base">
                    £{item.total.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Supplier and Delivery */}
          <div className="flex flex-col gap-6">
            {/* Supplier details */}
            <div className="flex flex-col gap-3">
              <h3 className="text-xl font-bold text-neutral-dark font-cormorant tracking-tight border-b border-gray-50 pb-2">
                Supplier
              </h3>
              <div className="bg-[#F9FAFB] border border-[#F4F4F4] rounded-[12px] p-6 flex flex-col gap-2">
                <span className="font-bold text-neutral-dark text-sm sm:text-base">
                  {supplierName}
                </span>
                <span className="text-xs text-neutral-gray font-medium leading-relaxed">
                  Flat 3 Capital Mill Apartments,<br />
                  Whiston Road
                </span>
              </div>
            </div>

            {/* Delivery details */}
            <div className="flex flex-col gap-3">
              <h3 className="text-xl font-bold text-neutral-dark font-cormorant tracking-tight border-b border-gray-50 pb-2">
                Delivery
              </h3>
              <div className="bg-[#F9FAFB] border border-[#F4F4F4] rounded-[12px] p-6 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-neutral-gray font-semibold uppercase tracking-wider">
                    Date & Time
                  </span>
                  <span className="font-bold text-neutral-dark text-sm">
                    {date}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-neutral-gray font-semibold uppercase tracking-wider">
                    Address
                  </span>
                  <span className="font-bold text-neutral-dark text-sm">
                    Not specified
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Total Section */}
        <div className="border-t border-gray-100 pt-6 flex items-center justify-between">
          <span className="text-xl font-bold text-neutral-dark font-cormorant tracking-tight">
            Total
          </span>
          <span className="text-3xl font-bold text-neutral-dark">
            £{displayTotal.toFixed(2)}
          </span>
        </div>

        {/* Action Buttons */}
        {(isConfirm || isAwaiting) && (
          <div className="flex items-center justify-end gap-3.5 mt-5">
            {isConfirm && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.94 }}
                transition={{ type: "spring", stiffness: 600, damping: 15 }}
                className="border border-forest-green text-forest-green hover:bg-[#F6F7F4] px-6 py-2.5 rounded-[12px] text-sm font-semibold transition cursor-pointer bg-white"
                onClick={() => setIsReportModalOpen(true)}
              >
                Report issue with order
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 600, damping: 15 }}
              className="bg-forest-green hover:bg-forest-green-hover text-white px-6 py-2.5 rounded-[12px] text-sm font-semibold shadow-sm transition cursor-pointer"
              onClick={() => {
                if (isConfirm) {
                  setIsRateModalOpen(true);
                } else {
                  onConfirm(id);
                }
              }}
            >
              {isConfirm ? "Confirm & Rate" : "Confirm Order"}
            </motion.button>
          </div>
        )}

        <RateOrderModal
          isOpen={isRateModalOpen}
          orderId={id}
          supplierName={supplierName}
          onClose={() => setIsRateModalOpen(false)}
          onSubmit={() => {
            setIsRateModalOpen(false);
            onConfirm(id);
          }}
        />

        <ReportIssueModal
          isOpen={isReportModalOpen}
          orderId={id}
          supplierName={supplierName}
          items={items}
          onClose={() => setIsReportModalOpen(false)}
          onSubmit={(issueType) => {
            setIsReportModalOpen(false);
            alert(`Issue Reported: "${issueType}". Credit request has been submitted to ${supplierName}.`);
          }}
        />
      </div>
    </div>
  );
};

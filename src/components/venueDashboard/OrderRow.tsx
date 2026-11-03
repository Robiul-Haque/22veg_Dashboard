import React, { memo } from 'react';
import { ShoppingCart, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export interface Order {
  id: string;
  orderNumber?: string;
  date: string;
  itemsCount: number;
  supplierName: string;
  price: number;
  status: 'confirm' | 'pending' | 'confirmed' | 'awaiting_confirmation' | 'cancelled' | 'delivery_done' | string;
  raw?: any;
}

interface OrderRowProps {
  order: Order;
  onConfirm?: (id: string) => void;
  onClick?: (id: string) => void;
}

export const OrderRow: React.FC<OrderRowProps> = memo(({ order, onConfirm, onClick }) => {
  const { id, date, itemsCount, supplierName, price, status } = order;

  // Custom styling depending on status
  const isConfirm = status === 'confirm';
  const isPending = status === 'pending';
  const isAwaiting = status === 'awaiting_confirmation';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      onClick={() => onClick?.(id)}
      className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 rounded-xl border transition-all duration-300 gap-4 sm:gap-6 cursor-pointer ${isConfirm || isAwaiting ? 'bg-[#FFFBEB] border-[#FDE047] shadow-sm hover:shadow-md' : 'bg-white border-[#F4F4F4] hover:border-gray-200 hover:shadow-sm'}`}
    >
      <div className="flex items-center gap-4 w-full sm:w-auto">
        {/* Status Icon */}
        <div className="shrink-0">
          {isConfirm || isAwaiting ? (
            <div className="w-12 h-12 rounded-full bg-[#FEF3C7] flex items-center justify-center text-[#D97706]">
              <AlertCircle className="w-6 h-6 animate-pulse" />
            </div>
          ) : (
            <div className="w-12 h-12 rounded-full bg-forest-green flex items-center justify-center text-white">
              <ShoppingCart className="w-5 h-5" />
            </div>
          )}
        </div>

        {/* Order Details */}
        <div className="flex flex-col gap-1.5 text-left">
          <h4 className="truncate text-[24px] font-medium leading-9 text-[#363B54] font-cormorant">
            {id}
          </h4>
          <div className="flex flex-wrap items-center gap-1.5 truncate text-[14px] font-normal leading-6 text-[#363B54] font-cormorant">
            <span>{date}</span>
            <span className="text-[#D1D5DB]">•</span>
            <span>{itemsCount} items</span>
            <span className="text-[#D1D5DB]">•</span>
            <span>{supplierName}</span>
          </div>
        </div>
      </div>

      {/* Pricing and Action Button */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
        {/* Price */}
        <span className="truncate text-[16px] font-normal leading-6 text-[#515151] font-cormorant">
          £{price.toFixed(2)}
        </span>

        {/* Action Button/Badge */}
        <div className="min-w-36 flex justify-end">
          {isConfirm ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (onConfirm) {
                  onConfirm(id);
                } else if (onClick) {
                  onClick(id);
                }
              }}
              className="bg-[#D97706] hover:bg-[#B45309] text-white text-[16px] font-semibold leading-4 font-cormorant px-5 py-2.5 rounded-xl shadow-xs text-center select-none transition-colors cursor-pointer"
            >
              Confirmation Needed
            </button>
          ) : isAwaiting ? (
            onConfirm ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onConfirm(id);
                }}
                className="bg-[#D97706] hover:bg-[#B45309] text-white text-[15px] font-semibold leading-4 font-cormorant px-4 py-2 rounded-xl shadow-xs text-center select-none transition-colors cursor-pointer"
              >
                Confirm Order
              </button>
            ) : (
              <span className="bg-[#D97706] text-white text-[16px] font-semibold leading-4 font-cormorant px-4 py-2 rounded-xl shadow-xs text-center select-none">
                Awaiting confirmation
              </span>
            )
          ) : isPending ? (
            <span className="bg-[#FEF9C3] text-[#854D0E] border border-[#FEF08A] text-xs font-semibold px-4 py-2 rounded-xl text-center capitalize select-none">
              Pending
            </span>
          ) : status === 'cancelled' ? (
            <span className="bg-[#FEF2F2] text-[#EF4444] border border-[#FEE2E2] text-xs font-semibold px-4 py-2 rounded-xl text-center select-none">
              Cancelled
            </span>
          ) : status === 'delivery_done' ? (
            <span className="bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] text-xs font-semibold px-4 py-2 rounded-xl text-center select-none">
              Delivery done
            </span>
          ) : (
            <span className="bg-[#EFF6FF] text-[#1E40AF] border border-[#DBEAFE] text-xs font-semibold px-4 py-2 rounded-xl text-center capitalize select-none">
              confirmed
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
});

OrderRow.displayName = 'OrderRow';
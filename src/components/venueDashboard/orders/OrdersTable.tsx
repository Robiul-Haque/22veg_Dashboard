import React from "react";
import type { Order } from "../../../types/order";
import { cn } from "../../../lib/cn";
import { ui } from "../../../constants/ui";

import OrderRow from "./OrderRow";

interface Props {
  orders: Order[];
  onConfirm: (id: string) => void;
  onClick?: (order: Order) => void;
  onViewPdf?: (order: Order) => void;
  onDownloadPdf?: (order: Order) => void;
  showPdfActions?: boolean;
  pagination?: React.ReactNode;
  isLoading?: boolean;
}

const OrdersTable = ({ orders, onConfirm, onClick, onViewPdf, onDownloadPdf, showPdfActions = true, pagination, isLoading = false }: Props) => {
  return (
    <div className="rounded-3xl border border-[#F4F4F4] bg-white p-4 sm:p-6 shadow-xs font-cormorant text-left flex flex-col gap-6">
      <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs">
        <div className="overflow-x-auto scrollbar-none">
          <table className="table-fixed w-full min-w-[980px] border-separate border-spacing-0 font-cormorant">
            <colgroup>
              <col className="w-[15%]" />
              <col className="w-[11%]" />
              <col className="w-[17%]" />
              <col className="w-[7%]" />
              <col className="w-[10%]" />
              <col className="w-[16%]" />
              <col className="w-[24%]" />
            </colgroup>
            <thead>
              <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                <th className={cn(ui.tableHeader, "px-4 sm:px-6 py-3.5 text-left")}>
                  Order Number
                </th>
                <th className={cn(ui.tableHeader, "px-4 sm:px-6 py-3.5 text-left")}>
                  Date
                </th>
                <th className={cn(ui.tableHeader, "px-4 sm:px-6 py-3.5 text-left")}>
                  Supplier
                </th>
                <th className={cn(ui.tableHeader, "px-4 sm:px-6 py-3.5 text-center")}>
                  Items
                </th>
                <th className={cn(ui.tableHeader, "px-4 sm:px-6 py-3.5 text-left")}>
                  Total
                </th>
                <th className={cn(ui.tableHeader, "px-4 sm:px-6 py-3.5 text-center")}>
                  Status
                </th>
                <th className={cn(ui.tableHeader, "px-4 sm:px-6 pr-6 sm:pr-8 py-3.5 text-right")}>
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, idx) => (
                  <tr key={`skeleton-${idx}`} className="animate-pulse border-b border-[#F4F4F4]">
                    <td className="px-4 sm:px-6 py-4">
                      <div className="h-4 w-28 bg-[#E9EBE8] rounded" />
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="h-4 w-20 bg-[#F0F2EE] rounded" />
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="h-4 w-32 bg-[#E9EBE8] rounded" />
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-center">
                      <div className="h-4 w-8 bg-[#F0F2EE] rounded mx-auto" />
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="h-4 w-16 bg-[#E9EBE8] rounded" />
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-center">
                      <div className="h-6 w-22 bg-[#E2E8E0] rounded-full mx-auto" />
                    </td>
                    <td className="px-4 sm:px-6 pr-6 sm:pr-8 py-4 text-right">
                      <div className="h-8 w-24 bg-[#E9EBE8] rounded-xl ml-auto" />
                    </td>
                  </tr>
                ))
              ) : orders.length ? (
                orders.map((order, idx) => (
                  <OrderRow
                    key={`${order.id}-${idx}`}
                    order={order}
                    onConfirm={onConfirm}
                    onClick={onClick}
                    onViewPdf={onViewPdf}
                    onDownloadPdf={onDownloadPdf}
                    showPdfActions={showPdfActions}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-20 text-center text-sm text-[#94A3B8]">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {pagination}
    </div>
  );
};

export default OrdersTable;
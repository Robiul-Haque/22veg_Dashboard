import React from "react";
import type { SupplierOrder } from "../../types/supplierOrder";
import { cn } from "../../lib/cn";
import StatusBadge from "../venueDashboard/orders/StatusBadge";
import PdfActions from "../venueDashboard/orders/PdfActions";

interface SupplierOrdersTableProps {
  orders: SupplierOrder[];
  onSelectOrder: (order: SupplierOrder) => void;
  onViewPdf: (order: SupplierOrder) => void;
  onDownloadPdf: (order: SupplierOrder) => void;
}

export const SupplierOrdersTable: React.FC<SupplierOrdersTableProps> = ({ orders, onSelectOrder, onViewPdf, onDownloadPdf }) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs font-cormorant text-left">
      <div className="overflow-x-auto scrollbar-none">
        <table className="table-fixed w-full min-w-230 border-separate border-spacing-0 font-cormorant text-left">
          <colgroup>
            <col className="w-[15%]" />
            <col className="w-[12%]" />
            <col className="w-[18%]" />
            <col className="w-[8%]" />
            <col className="w-[10%]" />
            <col className="w-[18%]" />
            <col className="w-[19%]" />
          </colgroup>
          <thead>
            <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
              <th className="px-3.5 sm:px-5 py-3 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] text-left">
                Order Number
              </th>
              <th className="px-3.5 sm:px-5 py-3 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] text-left">
                Date
              </th>
              <th className="px-3.5 sm:px-5 py-3 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] text-left">
                Venue
              </th>
              <th className="px-3.5 sm:px-5 py-3 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] text-center">
                Items
              </th>
              <th className="px-3.5 sm:px-5 py-3 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] text-left">
                Total
              </th>
              <th className="px-3.5 sm:px-5 py-3 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] text-center">
                Status
              </th>
              <th className="px-3.5 sm:px-5 pr-5 sm:pr-7 py-3 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] text-right">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {orders.length ? (
              orders.map((order, idx) => {
                const is24hr = order.status === "Placed in the last 24hrs";

                return (
                  <tr
                    key={`${order.id}-${idx}`}
                    onClick={() => onSelectOrder(order)}
                    className={cn(
                      "group border-b border-[#F0F0F0] transition-colors duration-150 cursor-pointer last:border-b-0",
                      is24hr ? "bg-[#FFFBEB]/40 hover:bg-[#FFFBEB]" : "hover:bg-[#FAFAFA]"
                    )}
                  >
                    <td className="px-3.5 sm:px-5 py-3 sm:py-3.5 font-semibold whitespace-nowrap text-neutral-dark font-cormorant text-sm sm:text-base">
                      {order.orderNumber}
                    </td>
                    <td className="px-3.5 sm:px-5 py-3 sm:py-3.5 whitespace-nowrap text-[#64748B] font-cormorant text-sm sm:text-base">
                      {order.placedDate}
                    </td>
                    <td className="px-3.5 sm:px-5 py-3 sm:py-3.5 text-neutral-dark font-medium font-cormorant text-sm sm:text-base truncate">
                      {order.client?.name || "Venue Client"}
                    </td>
                    <td className="px-3.5 sm:px-5 py-3 sm:py-3.5 text-center text-[#64748B] font-cormorant text-sm sm:text-base">
                      {order.itemsCount ?? (order.items?.length || 0)}
                    </td>
                    <td className="px-3.5 sm:px-5 py-3 sm:py-3.5 whitespace-nowrap font-semibold text-neutral-dark font-cormorant text-sm sm:text-base">
                      £{Number(order.totalPrice || 0).toFixed(2)}
                    </td>
                    <td className="px-3.5 sm:px-5 py-3 sm:py-3.5 text-center align-middle">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-3.5 sm:px-5 pr-5 sm:pr-7 py-3 sm:py-3.5 text-right align-middle">
                      <div
                        className="flex items-center justify-end gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <PdfActions
                          onView={() => onViewPdf(order)}
                          onDownload={() => onDownloadPdf(order)}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={7} className="px-6 py-16 text-center text-sm font-cormorant text-[#94A3B8]">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SupplierOrdersTable;
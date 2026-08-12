import React from "react";
import type { SupplierOrder } from "../../types/supplierOrder";
import { cn } from "../../lib/cn";
import { ui } from "../../constants/ui";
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
    <div className="overflow-hidden rounded-2xl border border-[#ECECEC] bg-white shadow-xs">
      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-0">
          <thead>
            <tr className="bg-[#F8F9FA]">
              <th className={cn(ui.tableHeader, "w-45 px-6 py-4 text-left")}>
                Order Number
              </th>
              <th className={cn(ui.tableHeader, "w-35 px-6 py-4 text-left")}>
                Date
              </th>
              <th className={cn(ui.tableHeader, "w-55 px-6 py-4 text-left")}>
                Venue
              </th>
              <th className={cn(ui.tableHeader, "w-22.5 px-6 py-4 text-center")}>
                Items
              </th>
              <th className={cn(ui.tableHeader, "w-35 px-6 py-4 text-left")}>
                Total
              </th>
              <th className={cn(ui.tableHeader, "w-45 px-6 py-4 text-center")}>
                Status
              </th>
              <th className={cn(ui.tableHeader, "w-45 px-6 py-4 text-center")}>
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
                      "group border-b border-[#ECECEC] transition-colors duration-200 cursor-pointer last:border-b-0",
                      is24hr ? "bg-[#FFFBEB]/40 hover:bg-[#FFFBEB]" : "hover:bg-[#FAFAFA]"
                    )}
                  >
                    <td className={cn(ui.tableCell, "px-6 py-5 font-semibold whitespace-nowrap text-neutral-dark")}>
                      {order.orderNumber}
                    </td>
                    <td className={cn(ui.tableCell, "px-6 py-5 whitespace-nowrap text-[#64748B]")}>
                      {order.placedDate}
                    </td>
                    <td className={cn(ui.tableCell, "px-6 py-5 text-neutral-dark font-medium")}>
                      {order.client.name}
                    </td>
                    <td className={cn(ui.tableCell, "px-6 py-5 text-center text-[#64748B]")}>
                      {order.itemsCount}
                    </td>
                    <td className={cn(ui.tableCell, "px-6 py-5 whitespace-nowrap font-semibold text-neutral-dark")}>
                      £{order.totalPrice.toFixed(2)}
                    </td>
                    <td className="px-6 py-5 text-center align-middle">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-6 py-5 text-center align-middle">
                      <div
                        className="flex items-center justify-center gap-2"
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
                <td colSpan={7} className="px-6 py-20 text-center text-sm text-[#94A3B8]">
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
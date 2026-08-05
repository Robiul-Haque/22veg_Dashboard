import type { Order } from "../../../types/order";
import { cn } from "../../../lib/cn";
import { ui } from "../../../constants/ui";

import OrderRow from "./OrderRow";

interface Props {
  orders: Order[];
  onConfirm: (id: string) => void;
  onViewPdf?: (order: Order) => void;
  onDownloadPdf?: (order: Order) => void;
  showPdfActions?: boolean;
}

const OrdersTable = ({ orders, onConfirm, onViewPdf, onDownloadPdf, showPdfActions = true }: Props) => {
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
                Supplier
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
              orders.map((order, idx) => (
                <OrderRow
                  key={`${order.id}-${idx}`}
                  order={order}
                  onConfirm={onConfirm}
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
  );
};

export default OrdersTable;
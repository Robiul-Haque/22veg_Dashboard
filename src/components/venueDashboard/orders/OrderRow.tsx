import type { Order } from "../../../types/order";
import { formatCurrency, formatDate } from "../../../utils/orderHelpers";
import StatusBadge from "./StatusBadge";
import PdfActions from "./PdfActions";
import { cn } from "../../../lib/cn";
import { ui } from "../../../constants/ui";

interface Props {
  order: Order;
  onConfirm: (id: string) => void;
  onViewPdf?: (order: Order) => void;
  onDownloadPdf?: (order: Order) => void;
  showPdfActions?: boolean;
}

const OrderRow = ({ order, onConfirm, onViewPdf, onDownloadPdf, showPdfActions = true }: Props) => {
  return (
    <tr className="group border-b border-[#ECECEC] transition-colors duration-200 hover:bg-[#FAFAFA] last:border-b-0">
      <td className={cn(ui.tableCell, "px-4 sm:px-6 py-3.5 sm:py-4 font-semibold whitespace-nowrap text-neutral-dark")}>
        {order.orderNumber}
      </td>
      <td className={cn(ui.tableCell, "px-4 sm:px-6 py-3.5 sm:py-4 whitespace-nowrap text-[#64748B]")}>
        {formatDate(order.createdAt)}
      </td>
      <td className={cn(ui.tableCell, "px-4 sm:px-6 py-3.5 sm:py-4 text-neutral-dark font-medium truncate")}>
        {order.supplier}
      </td>
      <td className={cn(ui.tableCell, "px-4 sm:px-6 py-3.5 sm:py-4 text-center text-[#64748B]")}>
        {order.items}
      </td>
      <td className={cn(ui.tableCell, "px-4 sm:px-6 py-3.5 sm:py-4 whitespace-nowrap font-semibold text-neutral-dark")}>
        {formatCurrency(order.total, order.currency)}
      </td>
      <td className="px-2 sm:px-4 py-3.5 sm:py-4 text-center align-middle">
        <StatusBadge status={order.status} onConfirm={() => onConfirm(order.id)}/>
      </td>
      <td className="px-2 sm:px-4 py-3.5 sm:py-4 text-center align-middle">
        <div className="flex items-center justify-center gap-2 w-full">
          {showPdfActions && onViewPdf && onDownloadPdf && (
            <PdfActions
              onView={() => onViewPdf(order)}
              onDownload={() => onDownloadPdf(order)}
            />
          )}
        </div>
      </td>
    </tr>
  );
};

export default OrderRow;
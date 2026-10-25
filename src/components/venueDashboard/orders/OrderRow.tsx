import type { Order } from "../../../types/order";
import { formatCurrency, formatDate } from "../../../utils/orderHelpers";
import StatusBadge from "./StatusBadge";
import PdfActions from "./PdfActions";
import { cn } from "../../../lib/cn";
import { ui } from "../../../constants/ui";

interface Props {
  order: Order;
  onConfirm: (id: string) => void;
  onClick?: (order: Order) => void;
  onViewPdf?: (order: Order) => void;
  onDownloadPdf?: (order: Order) => void;
  showPdfActions?: boolean;
}

const OrderRow = ({ order, onConfirm, onClick, onViewPdf, onDownloadPdf, showPdfActions = true }: Props) => {
  const handleRowClick = () => {
    if (onClick) {
      onClick(order);
    } else {
      onConfirm(order.id);
    }
  };

  return (
    <tr
      onClick={handleRowClick}
      className="group border-b border-[#ECECEC] transition-colors duration-200 hover:bg-[#FAFAFA] last:border-b-0 cursor-pointer"
    >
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
      <td className="px-3 sm:px-4 py-3.5 sm:py-4 text-center align-middle">
        <StatusBadge status={order.status} onConfirm={handleRowClick}/>
      </td>
      <td
        className="px-4 sm:px-6 pr-6 sm:pr-8 py-3.5 sm:py-4 text-right align-middle"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-end gap-2 w-full flex-nowrap">
          {order.status === "Confirmation_Needed" && (
            <button
              type="button"
              onClick={handleRowClick}
              className="bg-[#013220] hover:bg-[#002214] text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 font-cormorant"
            >
              Confirm & Rate
            </button>
          )}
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
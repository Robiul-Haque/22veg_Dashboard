import type { Order } from "../../../types/order";
import {
  formatCurrency,
  formatDate,
} from "../../../utils/orderHelpers";

import Button from "../../ui/Button";
import StatusBadge from "./StatusBadge";
import { cn } from "../../../lib/cn";
import { ui } from "../../../constants/ui";

interface Props {
  order: Order;
  onView: (id: string) => void;
  onConfirm: (id: string) => void;
}

const OrderRow = ({
  order,
  onView,
  onConfirm,
}: Props) => {
  return (
    <tr className="group border-b border-[#ECECEC] transition-colors duration-200 hover:bg-[#FAFAFA] last:border-b-0">
      <td
        className={cn(
          ui.tableCell,
          "px-6 py-5 font-semibold whitespace-nowrap"
        )}
      >
        {order.orderNumber}
      </td>

      <td
        className={cn(
          ui.tableCell,
          "px-6 py-5 whitespace-nowrap text-[#64748B]"
        )}
      >
        {formatDate(order.createdAt)}
      </td>

      <td
        className={cn(
          ui.tableCell,
          "px-6 py-5"
        )}
      >
        {order.supplier}
      </td>

      <td
        className={cn(
          ui.tableCell,
          "px-6 py-5 text-center"
        )}
      >
        {order.items}
      </td>

      <td
        className={cn(
          ui.tableCell,
          "px-6 py-5 whitespace-nowrap font-semibold"
        )}
      >
        {formatCurrency(
          order.total,
          order.currency
        )}
      </td>

      <td className="px-6 py-5 align-middle">
        <StatusBadge
          status={order.status}
          onConfirm={() => onConfirm(order.id)}
        />
      </td>

      <td className="px-6 py-5 text-center align-middle">
        <Button
          variant="secondary"
          onClick={() => onView(order.id)}
          className="h-8 min-w-[90px] text-xs font-semibold"
        >
          View
        </Button>
      </td>
    </tr>
  );
};

export default OrderRow;
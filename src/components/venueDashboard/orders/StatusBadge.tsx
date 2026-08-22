import type { OrderStatus } from "../../../types/order";
import type { SupplierOrderStatus } from "../../../types/supplierOrder";
import { cn } from "../../../lib/cn";

interface Props {
  status: OrderStatus | SupplierOrderStatus | string;
  onConfirm?: () => void;
}

const badgeBaseClass = "inline-flex h-8 max-w-full items-center justify-center rounded-md px-3 text-xs font-medium select-none whitespace-nowrap text-center transition-colors shrink-0";

const StatusBadge = ({ status, onConfirm }: Props) => {
  switch (status) {
    case "Delivered":
      return (
        <span className={cn(badgeBaseClass, "border border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]")}>
          Delivered
        </span>
      );

    case "Paid":
      return (
        <span className={cn(badgeBaseClass, "border border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D]")}>
          Paid
        </span>
      );

    case "On Account":
      return (
        <span className={cn(badgeBaseClass, "border border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]")}>
          On Account
        </span>
      );

    case "Pending":
      return (
        <span className={cn(badgeBaseClass, "border border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]")}>
          Pending
        </span>
      );

    case "Placed in the last 24hrs":
      return (
        <span className={cn(badgeBaseClass, "border border-[#FCD34D] bg-[rgba(230,144,43,0.17)] text-[#D97706]")}>
          Placed in last 24hrs
        </span>
      );

    case "Credit Requested":
      return (
        <span className={cn(badgeBaseClass, "border border-[#F3ADAF] bg-[#FCEAEB] text-[#E03137]")}>
          Credit Requested
        </span>
      );

    case "Confirmation_Needed":
      return onConfirm ? (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onConfirm();
          }}
          className={cn(badgeBaseClass, "bg-[#D97706] hover:bg-[#B45309] text-white cursor-pointer transition-colors")}
        >
          Confirmation Needed
        </button>
      ) : (
        <span className={cn(badgeBaseClass, "bg-[#D97706] text-white")}>
          Confirmation Needed
        </span>
      );

    default:
      return (
        <span className={cn(badgeBaseClass, "border border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]")}>
          {status}
        </span>
      );
  }
};

export default StatusBadge;
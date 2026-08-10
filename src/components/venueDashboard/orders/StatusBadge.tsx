import type { OrderStatus } from "../../../types/order";
import Badge from "../../ui/Badge";

interface Props {
  status: OrderStatus;
  onConfirm?: () => void;
}

const StatusBadge = ({ status }: Props) => {
  switch (status) {
    case "Delivered":
      return (
        <Badge variant="success">
          Delivered
        </Badge>
      );

    case "Paid":
      return (
        <Badge variant="success">
          Paid
        </Badge>
      );

    case "On Account":
      return (
        <Badge variant="warning">
          On Account
        </Badge>
      );

    case "Pending":
      return (
        <Badge variant="warning">
          Pending
        </Badge>
      );

    case "Confirmation_Needed":
      return (
        <span className="inline-flex h-8 min-w-27.5 items-center justify-center rounded-md px-3 text-xs font-medium bg-[#D97706] text-white select-none">
          Confirmation Needed
        </span>
      );

    default:
      return null;
  }
};

export default StatusBadge;
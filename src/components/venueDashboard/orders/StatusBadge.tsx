import type { OrderStatus } from "../../../types/order";
import Badge from "../../ui/Badge";
import Button from "../../ui/Button";

interface Props {
  status: OrderStatus;
  onConfirm?: () => void;
}

const StatusBadge = ({
  status,
  onConfirm,
}: Props) => {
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
        <Button
          onClick={onConfirm}
          className="h-8 min-w-[110px] px-3 text-xs bg-[#D97706] hover:bg-[#B45309] border-none text-white"
        >
          Confirm
        </Button>
      );

    default:
      return null;
  }
};

export default StatusBadge;
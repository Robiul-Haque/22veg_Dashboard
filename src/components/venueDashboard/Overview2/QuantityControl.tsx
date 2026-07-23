import { Minus, Plus } from "lucide-react";

interface Props {
  value: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

const QuantityControl = ({
  value,
  onIncrease,
  onDecrease,
}: Props) => {
  return (
    <div className="flex items-center justify-center gap-2">
      <button
        type="button"
        onClick={onDecrease}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D1D5DB] transition hover:bg-gray-50"
      >
        <Minus size={16} />
      </button>

      <span className="min-w-[32px] text-center text-base">
        {value}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D1D5DB] transition hover:bg-gray-50"
      >
        <Plus size={16} />
      </button>
    </div>
  );
};

export default QuantityControl;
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
        disabled={value === 0}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Minus size={16} />
      </button>

      <span className="min-w-[32px] text-center text-sm font-semibold text-[#363B54]">
        {value}
      </span>

      <button
        type="button"
        onClick={onIncrease}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white transition hover:bg-gray-50"
      >
        <Plus size={16} />
      </button>
    </div>
  );
};

export default QuantityControl;
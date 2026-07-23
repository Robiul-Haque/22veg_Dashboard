interface Props {
  subtotal: number;
  delivery: number;
  total: number;
}

const SummaryTotals = ({
  subtotal,
  delivery,
  total,
}: Props) => {
  return (
    <div className="space-y-2 border-t border-[#ECECEC] pt-4">
      {/* Subtotal */}
      <div className="flex items-center justify-between">
        <span className="font-cormorant text-sm text-[#363B54]">
          Subtotal
        </span>

        <span className="font-cormorant text-base font-bold text-[#14532D]">
          £{subtotal.toFixed(2)}
        </span>
      </div>


      {/* Delivery */}
      <div className="flex items-center justify-between">
        <span className="font-cormorant text-sm text-[#363B54]">
          Delivery
        </span>

        <span className="font-cormorant text-base font-bold text-[#14532D]">
          £{delivery.toFixed(2)}
        </span>
      </div>


      {/* Total */}
      <div className="mt-3 flex items-center justify-between">
        <span className="font-cormorant text-lg font-bold text-[#363B54]">
          Total
        </span>

        <span className="font-cormorant text-xl font-bold text-green-700">
          £{total.toFixed(2)}
        </span>
      </div>
    </div>
  );
};

export default SummaryTotals;
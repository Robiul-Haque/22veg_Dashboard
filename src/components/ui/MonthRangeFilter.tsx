import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "../../lib/cn";

interface Props {
  fromMonth: string;
  toMonth: string;
  onFromMonthChange: (value: string) => void;
  onToMonthChange: (value: string) => void;
  onSearch?: () => void;
  className?: string;
}

const dateOptions = [
  "20 May 26", "20 June 26", "20 July 26", "20 August 26",
  "20 September 26", "20 October 26", "20 November 26", "20 December 26",
  "20 January 26", "20 February 26", "20 March 26", "20 April 26"
];

function MonthDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full font-cormorant">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="h-11 w-full flex items-center justify-between gap-2 bg-[#FAFAFA] hover:bg-gray-100 border border-[#E5E7EB] rounded-xl px-3.5 text-sm font-cormorant text-[#374151] transition cursor-pointer select-none"
      >
        <span>{value}</span>
        <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-200", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 mt-2 w-full max-h-56 bg-white rounded-2xl shadow-lg border border-[#E5E7EB] py-1.5 z-20 overflow-y-auto font-cormorant text-sm"
            >
              {dateOptions.map((date) => (
                <button
                  key={date}
                  type="button"
                  onClick={() => {
                    onChange(date);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full text-left px-4 py-2 hover:bg-gray-50 transition cursor-pointer font-cormorant text-sm",
                    value === date && "font-semibold text-forest-green bg-green-50/50"
                  )}
                >
                  {date}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function MonthRangeFilter({
  fromMonth,
  toMonth,
  onFromMonthChange,
  onToMonthChange,
  onSearch,
  className
}: Props) {
  const safeFrom = dateOptions.includes(fromMonth) ? fromMonth : (dateOptions[0] || fromMonth);
  const safeTo = dateOptions.includes(toMonth) ? toMonth : (dateOptions[1] || toMonth);

  return (
    <div className={cn("rounded-3xl bg-white p-5 sm:p-6 border border-[#F4F4F4] shadow-xs flex flex-col sm:flex-row items-end gap-4 text-left font-cormorant", className)}>
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full">
        {/* From */}
        <div className="flex flex-col gap-2">
          <label className="text-base font-bold text-[#0A0A0A]">From</label>
          <MonthDropdown value={safeFrom} onChange={onFromMonthChange} />
        </div>

        {/* To */}
        <div className="flex flex-col gap-2">
          <label className="text-base font-bold text-[#0A0A0A]">To</label>
          <MonthDropdown value={safeTo} onChange={onToMonthChange} />
        </div>
      </div>

      <button
        type="button"
        onClick={onSearch}
        className="w-full sm:w-auto h-11 px-8 bg-forest-green hover:bg-forest-green-hover text-white font-medium text-base rounded-xl transition duration-200 shadow-xs cursor-pointer shrink-0 flex items-center justify-center"
      >
        Search
      </button>
    </div>
  );
}
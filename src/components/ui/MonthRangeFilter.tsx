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

const dateOptions = ["20 May 26", "20 June 26", "20 July 26", "20 August 26", "20 September 26", "20 October 26", "20 November 26", "20 December 26", "20 January 26", "20 February 26", "20 March 26", "20 April 26"];

export default function MonthRangeFilter({ fromMonth, toMonth, onFromMonthChange, onToMonthChange, onSearch, className }: Props) {
  // Ensure the current selection exists in dateOptions or fallback
  const safeFrom = dateOptions.includes(fromMonth) ? fromMonth : (dateOptions[0] || fromMonth);
  const safeTo = dateOptions.includes(toMonth) ? toMonth : (dateOptions[1] || toMonth);

  return (
    <div className={cn("rounded-3xl bg-white p-5 sm:p-6 border border-[#F4F4F4] shadow-xs flex flex-col sm:flex-row items-end gap-4 sm:g text-left font-cormorant", className)}>
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full">
        {/* From */}
        <div className="flex flex-col gap-2">
          <label className="text-base font-bold text-[#0A0A0A]">
            From
          </label>

          <div className="relative">
            <select
              value={safeFrom}
              onChange={(e) => onFromMonthChange(e.target.value)}
              className="h-12 w-full appearance-none rounded-2xl border border-gray-100 bg-[#F4F4F4] px-4 pr-10 text-base font-medium text-[#363B54] focus:outline-none focus:ring-2 focus:ring-forest-green/20 transition cursor-pointer"
            >
              {dateOptions.map((date) => (<option key={date} value={date}>{date}</option>))}
            </select>

            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500"
              size={18}
            />
          </div>
        </div>

        {/* To */}
        <div className="flex flex-col gap-2">
          <label className="text-base font-bold text-[#0A0A0A]">To</label>

          <div className="relative">
            <select
              value={safeTo}
              onChange={(e) => onToMonthChange(e.target.value)}
              className="h-12 w-full appearance-none rounded-2xl border border-gray-100 bg-[#F4F4F4] px-4 pr-10 text-base font-medium text-[#363B54] focus:outline-none focus:ring-2 focus:ring-forest-green/20 transition cursor-pointer"
            >
              {dateOptions.map((date) => (<option key={date} value={date}>{date}</option>))}
            </select>

            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500"
              size={18}
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onSearch}
        className="w-full sm:w-auto h-12 px-8 bg-forest-green hover:bg-forest-green-hover text-white font-medium text-base rounded-xl transition duration-200 shadow-xs cursor-pointer shrink-0 flex items-center justify-center"
      >
        Search
      </button>
    </div>
  );
}
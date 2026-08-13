import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "../../../lib/cn";

interface Props {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const SORT_OPTIONS = [
  { value: "date-newest", label: "Newest" },
  { value: "date-oldest", label: "Oldest" },
  { value: "supplier", label: "Supplier" },
  { value: "price", label: "Total Price" },
];

const SortDropdown: React.FC<Props> = ({ value, onChange, className }) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = SORT_OPTIONS.find((opt) => opt.value === value);
  const displayLabel = selectedOption ? selectedOption.label : "Sort by Supplier";

  return (
    <div className={cn("relative shrink-0 font-cormorant", className)}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-2.5 w-full bg-[#FAFAFA] hover:bg-gray-100 border border-[#E5E7EB] rounded-xl px-3.5 py-2 font-cormorant text-sm text-[#374151] transition cursor-pointer select-none"
      >
        <span>{displayLabel}</span>
        <ChevronDown className={cn("w-4 h-4 text-gray-500 transition-transform duration-200", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 mt-2 w-44 bg-white rounded-2xl shadow-lg border border-[#E5E7EB] py-1.5 z-20 overflow-hidden font-cormorant text-sm"
            >
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full text-left px-4 py-2 hover:bg-gray-50 transition cursor-pointer",
                    value === option.value && "font-semibold text-forest-green bg-green-50/50"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SortDropdown;
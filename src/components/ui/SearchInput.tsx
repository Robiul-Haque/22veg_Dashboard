import { Search, X } from "lucide-react";
import { cn } from "../../lib/cn";

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const SearchInput = ({
  value,
  onChange,
  placeholder = "Search orders...",
  className,
}: Props) => {
  return (
    <div className={cn("relative flex-1 min-w-0", className)}>
      <Search
        size={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        aria-label={placeholder}
        className="w-full h-10.5 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] focus:bg-white pl-9 pr-8 font-cormorant text-sm font-medium text-[#111827] placeholder:text-gray-400 outline-none transition focus:border-forest-green focus:ring-1 focus:ring-forest-green/20 [&::-webkit-search-cancel-button]:appearance-none"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Clear search"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
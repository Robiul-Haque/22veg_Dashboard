import { Search, X } from "lucide-react";
import { cn } from "../../../lib/cn";
import { ui } from "../../../constants/ui";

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
    <div className={cn("relative", className)}>
      <Search
        size={18}
        strokeWidth={2}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#94A3B8]"
      />

      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        aria-label="Search orders"
        className={cn(
          ui.input,
          "w-full pl-10 pr-10"
        )}
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#94A3B8] transition-colors hover:bg-gray-100 hover:text-[#363B54]"
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchInput;
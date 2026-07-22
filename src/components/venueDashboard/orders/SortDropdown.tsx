import { ChevronDown } from "lucide-react";
import { cn } from "../../../lib/cn";
import { ui } from "../../../constants/ui";

interface Props {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const SortDropdown = ({
  value,
  onChange,
  className,
}: Props) => {
  return (
    <div className={cn("relative", className)}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          ui.input,
          "appearance-none cursor-pointer pr-10"
        )}
      >
        <option value="date-newest">Newest</option>
        <option value="date-oldest">Oldest</option>
        <option value="supplier">Supplier</option>
        <option value="price">Total Price</option>
      </select>

      <ChevronDown
        size={18}
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#9A9CA7]"
      />
    </div>
  );
};

export default SortDropdown;
import { cn } from "../../../lib/cn";
import { ui } from "../../../constants/ui";

interface Props {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

const SortDropdown = ({ value, onChange, className }: Props) => {
  return (
    <div className={cn("relative", className)}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(ui.input, "appearance-none cursor-pointer pr-10 pl-3 [-moz-appearance:none] [-webkit-appearance:none]")}
      >
        <option value="" disabled>Sort by Supplier</option>
        <option value="date-newest">Newest</option>
        <option value="date-oldest">Oldest</option>
        <option value="supplier">Supplier</option>
        <option value="price">Total Price</option>
      </select>
    </div>
  );
};

export default SortDropdown;
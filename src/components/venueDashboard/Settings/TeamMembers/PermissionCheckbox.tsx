import { Check } from "lucide-react";

interface PermissionCheckboxProps {
  label: string;
  checked: boolean;
  onChange: () => void;
}

export default function PermissionCheckbox({
  label,
  checked,
  onChange,
}: PermissionCheckboxProps) {
  return (
    <label className="flex cursor-pointer items-center gap-3 select-none">
      <button
        type="button"
        onClick={onChange}
        className={`flex h-4 w-4 items-center justify-center rounded border transition ${
          checked
            ? "border-primary bg-primary text-white"
            : "border-gray-300 bg-white"
        }`}
      >
        {checked && <Check size={12} strokeWidth={3} />}
      </button>

      <span className="text-sm text-neutral-900">
        {label}
      </span>
    </label>
  );
}
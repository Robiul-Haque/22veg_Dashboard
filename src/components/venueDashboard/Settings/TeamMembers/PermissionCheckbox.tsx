import { Check } from "lucide-react";

interface PermissionCheckboxProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: () => void;
}

export default function PermissionCheckbox({
  label,
  description,
  checked,
  onChange,
}: PermissionCheckboxProps) {
  return (
    <label className="flex cursor-pointer items-start gap-3 select-none py-1">
      <button
        type="button"
        onClick={onChange}
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
          checked
            ? "border-forest-green bg-forest-green text-white"
            : "border-gray-300 bg-white"
        }`}
      >
        {checked && <Check size={12} strokeWidth={3} />}
      </button>

      <div className="flex flex-col">
        <span className="font-cormorant text-sm font-semibold text-neutral-900 leading-tight">
          {label}
        </span>
        {description && (
          <span className="font-cormorant text-xs text-neutral-500 mt-0.5 leading-snug">
            {description}
          </span>
        )}
      </div>
    </label>
  );
}
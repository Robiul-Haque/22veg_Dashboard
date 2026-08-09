import { Check } from "lucide-react";

interface PermissionCheckboxProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: () => void;
}

export default function PermissionCheckbox({ label, description, checked, onChange }: PermissionCheckboxProps) {
  return (
    <label
      onClick={onChange}
      className="flex cursor-pointer items-center gap-3 select-none group"
    >
      <div
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-150 ${checked
          ? "border-[#013220] bg-[#013220] text-white"
          : "border-[#013220] bg-white text-transparent group-hover:border-[#013220]"
          }`}
      >
        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
      </div>

      <div className="flex flex-col">
        <span className="font-cormorant text-sm text-[#374151]">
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
import { ChevronDown } from "lucide-react";

interface SelectFieldProps {
    label: string;
    name: string;
    value?: string;
    placeholder?: string;
    options: {
        label: string;
        value: string;
    }[];
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

export default function SelectField({
    label,
    name,
    value,
    placeholder = "Select",
    options,
    onChange,
}: SelectFieldProps) {
    return (
        <div className="flex w-full flex-col gap-2">
            <label className="text-sm font-semibold leading-6 text-neutral-900">
                {label}
            </label>

            <div className="relative">
                <select
                    name={name}
                    value={value ?? ""}
                    onChange={onChange}
                    className="
            w-full appearance-none rounded-lg bg-neutral-50 p-3 pr-10
            text-xs leading-4 text-neutral-600
            outline outline-1 outline-offset-[-1px] outline-zinc-100
          "
                >
                    {!value && (
                        <option value="" disabled>
                            {placeholder}
                        </option>
                    )}

                    {options.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                        >
                            {option.label}
                        </option>
                    ))}
                </select>

                <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-zinc-800"
                />
            </div>
        </div>
    );
}
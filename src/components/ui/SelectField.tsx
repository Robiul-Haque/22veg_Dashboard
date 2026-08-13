import { Fragment } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { Check, ChevronDown } from "lucide-react";

interface Option {
    label: string;
    value: string;
}

interface SelectFieldProps {
    label?: string;
    name?: string;
    value?: string;
    placeholder?: string;
    options: Option[];
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    disabled?: boolean;
    className?: string;
    maxVisibleItems?: number;
}

export default function SelectField({ label, name, value, placeholder = "Select", options, onChange, disabled = false, className = "", maxVisibleItems = 3 }: SelectFieldProps) {
    const selected = options.find((item) => item.value === value) || null;

    return (
        <div className={`flex w-full flex-col gap-2 ${className}`}>
            {label && (
                <label
                    htmlFor={name}
                    className="text-sm font-semibold leading-6 text-neutral-900"
                >
                    {label}
                </label>
            )}

            <Listbox
                value={value ?? ""}
                onChange={(selectedValue) => {
                    if (!onChange) return;

                    onChange({
                        target: {
                            name: name ?? "",
                            value: selectedValue,
                        },
                    } as React.ChangeEvent<HTMLSelectElement>);
                }}
                disabled={disabled}
            ><div className="relative">
                    <Listbox.Button
                        className="
              relative flex w-full items-center justify-between
              rounded-xl border border-[#E5E7EB]
              bg-[#FAFAFA] hover:bg-gray-100
              pl-3.5 pr-9 py-2.5
              text-left font-cormorant text-sm text-[#374151]
              transition-all
              focus:outline-none focus:ring-1 focus:ring-forest-green/20 focus:border-forest-green
              disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer select-none
            "
                    >
                        <span className={selected ? "" : "text-gray-400"}>
                            {selected?.label ?? placeholder}
                        </span>

                        <ChevronDown
                            size={16}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
                        />
                    </Listbox.Button>

                    <Transition
                        as={Fragment}
                        leave="transition ease-in duration-100"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <Listbox.Options
                            className="
                absolute z-50 mt-2 w-full
                overflow-hidden rounded-2xl
                border border-[#E5E7EB]
                bg-white
                py-1.5
                shadow-lg
                focus:outline-none
                overflow-y-auto
                font-cormorant text-sm
              "
                            style={{
                                maxHeight: `${maxVisibleItems * 50}px`,
                            }}
                        >
                            {options.map((option) => (
                                <Listbox.Option
                                    key={option.value}
                                    value={option.value}
                                    className={({ active, selected }: any) =>
                                        `
                    flex cursor-pointer items-center justify-between
                    px-4 py-2 font-cormorant text-sm
                    transition-colors
                    ${selected ? "font-semibold text-forest-green bg-green-50/50" : active ? "bg-gray-50 text-[#374151]" : "text-[#374151]"}
                  `
                                    }
                                >
                                    {({ selected }: any) => (
                                        <>
                                            <span>
                                                {option.label}
                                            </span>

                                            {selected && (
                                                <Check
                                                    size={16}
                                                    className="text-forest-green"
                                                />
                                            )}
                                        </>
                                    )}
                                </Listbox.Option>
                            ))}
                        </Listbox.Options>
                    </Transition>
                </div>
            </Listbox>
        </div>
    );
}
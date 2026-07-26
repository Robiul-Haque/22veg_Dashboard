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
    onChange?: (
        e: React.ChangeEvent<HTMLSelectElement>
    ) => void;
    disabled?: boolean;
    className?: string;
    maxVisibleItems?: number;
}

export default function SelectField({
    label,
    name,
    value,
    placeholder = "Select",
    options,
    onChange,
    disabled = false,
    className = "",
    maxVisibleItems = 3,
}: SelectFieldProps) {
    const selected =
        options.find((item) => item.value === value) || null;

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
              rounded-lg border border-zinc-100
              bg-neutral-50
              px-3 py-3
              text-left text-xs text-neutral-700
              transition-all
              focus:outline-none focus:ring-2 focus:ring-neutral-300
              disabled:cursor-not-allowed disabled:opacity-60
            "
                    >
                        <span className={selected ? "" : "text-neutral-400"}>
                            {selected?.label ?? placeholder}
                        </span>

                        <ChevronDown
                            size={18}
                            className="text-zinc-700"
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
                overflow-hidden rounded-xl
                border border-neutral-200
                bg-white
                p-2
                shadow-[0_10px_30px_rgba(0,0,0,0.12)]
                focus:outline-none
                overflow-y-auto
              "
                            style={{
                                maxHeight: `${maxVisibleItems * 56}px`,
                            }}
                        >
                            {options.map((option) => (
                                <Listbox.Option
                                    key={option.value}
                                    value={option.value}
                                    className={({ active }: any) =>
                                        `
                    flex cursor-pointer items-center justify-between
                    rounded-lg px-4 py-4 text-sm
                    transition-colors
                    ${active
                                            ? "bg-neutral-100"
                                            : "bg-white"
                                        }
                  `
                                    }
                                >
                                    {({ selected }: any) => (
                                        <>
                                            <span
                                                className={
                                                    selected
                                                        ? "font-medium text-neutral-900"
                                                        : "text-neutral-700"
                                                }
                                            >
                                                {option.label}
                                            </span>

                                            {selected && (
                                                <Check
                                                    size={16}
                                                    className="text-neutral-900"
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
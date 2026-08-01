interface Props {
    tabs: string[];
    value: string;
    onChange: (value: string) => void;
}

export default function FilterTabs({
    tabs,
    value,
    onChange,
}: Props) {
    if (!tabs || tabs.length === 0) return null;

    return (
        <div className="w-full p-1.5 bg-white rounded-2xl border border-[#E5E7EB] overflow-x-auto">
            <div className="flex items-center gap-2 w-max">
                {tabs.map((tab) => {
                    const active = value === tab;

                    return (
                        <button
                            key={tab}
                            onClick={() => onChange(tab)}
                            className={`
                                px-3.5 py-2 rounded-[10px]
                                whitespace-nowrap
                                transition-all duration-200
                                ${
                                    active
                                        ? "bg-primary text-white  font-semibold"
                                        : "border border-[#E5E7EB] text-black font-medium hover:bg-gray-50"
                                }
                            `}
                        >
                            <span className="font-cormorant text-sm leading-5">
                                {tab}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
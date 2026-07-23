import { cn } from "../../../../lib/cn";

const tabs = [
  "All",
  "Best Value",
  "Second Best Value",
  "Best Reviews",
];

interface Props {
  value: string;
  onChange: (tab: string) => void;
}

export default function SupplierTabs({
  value,
  onChange,
}: Props) {
  return (
    <div className="inline-flex w-full items-center gap-2 overflow-x-auto rounded-xl bg-[#F3F4F6] p-1.5">
      {tabs.map((tab) => {
        const active = value === tab;

        return (
          <button
            key={tab}
            type="button"
            onClick={() => onChange(tab)}
            className={cn(
              "whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-200",
              active
                ? "bg-white text-[#0A0A0A] shadow-sm"
                : "text-[#6B7280] hover:bg-white/60 hover:text-[#0A0A0A]"
            )}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
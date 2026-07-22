import { cn } from "../../../lib/cn";

interface Tab {
  id: string;
  label: string;
}

interface Props {
  tabs: Tab[];
  value: string;
  onChange: (id: string) => void;
}

const FilterTabs = ({
  tabs,
  value,
  onChange,
}: Props) => {
  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            "rounded-xl border px-5 py-2 text-sm font-semibold transition-all",
            value === tab.id
              ? "border-primary bg-primary text-white"
              : "border-[#ECECEC] bg-white text-[#363B54] hover:border-primary"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default FilterTabs;
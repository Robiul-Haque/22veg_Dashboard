import Button from "../../ui/Button";

interface Props {
  tabs: any[];
  activeTab: string;
  onChange: (tab: string) => void;
}

export default function InvoiceTabs({
  tabs,
  activeTab,
  onChange,
}: Props) {
  return (
    <div className="inline-flex items-center gap-3 rounded-xl border border-zinc-100 bg-white p-2">
      {tabs.map((tab) => {
        const active = activeTab === tab.id;

        return (
          <Button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`rounded-xl px-5 py-2.5 transition-all ${
              active
                ? "bg-primary font-semibold text-white"
                : "bg-secondary text-black hover:bg-neutral-100"
            }`}
          >
            {tab.label}
          </Button>
        );
      })}
    </div>
  );
}
import Button from "./Button";

interface Tab {
    id: string;
    label: string;
}

interface Props {
    tabs: Tab[];
    activeTab: string;
    onChange: (id: string) => void;
    className?: string;
}

export default function Tabs({
    tabs,
    activeTab,
    onChange,
    className = "",
}: Props) {
    return (
        <div
            className={`inline-flex items-center gap-3 rounded-xl border border-zinc-100 bg-white p-2 ${className}`}
        >
            {tabs.map((tab) => {
                const active = activeTab === tab.id;

                return (
                    <Button
                        key={tab.id}
                        onClick={() => onChange(tab.id)}
                        className={`rounded-xl px-5 py-2.5 transition-all ${active
                                ? "bg-primary font-semibold text-white"
                                : "bg-secondary text-black hover:bg-neutral-50"
                            }`}
                    >
                        {tab.label}
                    </Button>
                );
            })}
        </div>
    );
}
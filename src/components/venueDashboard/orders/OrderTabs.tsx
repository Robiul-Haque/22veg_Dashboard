import { cn } from "../../../lib/cn";

const tabs = [
  {
    id: "all",
    label: "All Order History",
  },
  {
    id: "confirm",
    label: "Delivery Confirmation",
  },
  {
    id: "invoice",
    label: "Invoices",
  },
  {
    id: "credit",
    label: "Credit Notes",
  },
  {
    id: "claim",
    label: "Claims",
  },
];

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const OrderTabs = ({
  value,
  onChange,
}: Props) => {
  return (
    <div className="overflow-x-auto scrollbar-none scroll-smooth snap-x snap-mandatory">
      <div className="inline-flex min-w-max gap-2 rounded-xl border border-[#E9E9E9] bg-[#F8F9FA] p-2">
        {tabs.map((tab) => {
          const active = value === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-all duration-200 snap-start sm:px-4 sm:py-2.5",
                active
                  ? "bg-white text-primary shadow-sm"
                  : "text-[#64748B] hover:bg-white hover:text-[#363B54]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OrderTabs;
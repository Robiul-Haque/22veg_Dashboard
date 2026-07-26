import {
  CalendarDays,
  RefreshCcw,
  Repeat,
} from "lucide-react";

interface BillingInfoCardsProps {
  cards: any[];
}

export default function BillingInfoCards({
  cards,
}: BillingInfoCardsProps) {
  const getIcon = (label: string) => {
    switch (label) {
      case "Renewal Date":
        return <CalendarDays className="h-4 w-4 text-primary" />;

      case "Auto Renewal":
        return <RefreshCcw className="h-4 w-4 text-primary" />;

      case "Billing Cycle":
        return <Repeat className="h-4 w-4 text-primary" />;

      default:
        return null;
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.id}
          className="rounded-xl border border-gray-100 bg-white p-3"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="flex h-4 w-4 items-center justify-center">
              {getIcon(card.label)}
            </div>

            <div className="text-center">
              <p className="text-xs font-normal text-primary">
                {card.label}
              </p>
            </div>

            <p className="text-sm font-medium text-slate-800">
              {card.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
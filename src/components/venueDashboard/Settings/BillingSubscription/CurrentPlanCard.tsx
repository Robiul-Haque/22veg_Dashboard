import { CheckCircle2 } from "lucide-react";
import Button from "../../../ui/Button";
import BillingInfoCards from "./BillingInfoCards";

interface CurrentPlanCardProps {
  plan: any;
  saving?: boolean;
  infoCards: any;
  onUpgrade: () => void;
  onCancel: () => void;
}

export default function CurrentPlanCard({ plan, saving = false, infoCards, onUpgrade, onCancel }: CurrentPlanCardProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 grid gap-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Current Plan
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-bold text-gray-900">
              {plan.name}
            </h3>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EE] border border-[#013220]/20 px-3 py-1 text-xs sm:text-sm font-bold text-[#013220] shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#013220] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#013220]"></span>
              </span>
              <CheckCircle2 className="h-4 w-4 text-[#013220]" />
              <span className="capitalize">{plan.status}</span>
            </span>
          </div>
        </div>

        <div className="text-left lg:text-right">
          <h2 className="text-3xl font-extrabold text-primary">
            £{plan.price}
          </h2>

          <p className="text-xs text-gray-400">
            per month
          </p>
        </div>
      </div>

      {/* Billing Info */}
      <BillingInfoCards cards={infoCards} />

      <div className="flex flex-wrap items-center justify-end gap-3 sm:gap-4 w-full">
        <Button
          variant="secondary"
          disabled={saving}
          className="border-red-100 text-red-600 hover:bg-red-50 shrink-0"
          onClick={onCancel}
        >
          Cancel Subscription
        </Button>

        <Button
          onClick={onUpgrade}
          className="shrink-0"
        >
          Upgrade Plan
        </Button>
      </div>
    </div>
  );
}
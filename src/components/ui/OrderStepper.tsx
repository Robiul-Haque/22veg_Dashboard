// components/venueDashboard/createOrder/OrderStepper.tsx

import { Check } from "lucide-react";
import { cn } from "../../lib/cn";

export interface StepItem {
  id: string;
  title: string;
}

interface Props {
  current: number;
}

const steps: StepItem[] = [
  {
    id: "overview",
    title: "Overview",
  },
  {
    id: "products",
    title: "Search Products",
  },
  {
    id: "compare",
    title: "Compare",
  },
  {
    id: "summary",
    title: "Overview",
  },
  {
    id: "payment",
    title: "Payment",
  },
];

const OrderStepper = ({
  current,
}: Props) => {
  return (
    <div className="flex items-center justify-between overflow-x-auto">
      {steps.map((step, index) => {
        const active = index === current;

        const completed = index < current;

        return (
          <div
            key={step.id}
            className="flex min-w-max flex-1 items-center"
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold transition",
                  completed &&
                    "border-primary bg-primary text-white",
                  active &&
                    "border-primary bg-primary text-white shadow",
                  !active &&
                    !completed &&
                    "border-[#D9D9D9] bg-white text-[#94A3B8]"
                )}
              >
                {completed ? (
                  <Check size={16} />
                ) : (
                  index + 1
                )}
              </div>

              <span
                className={cn(
                  "whitespace-nowrap text-sm font-medium",
                  active
                    ? "text-[#363B54]"
                    : "text-[#94A3B8]"
                )}
              >
                {step.title}
              </span>
            </div>

            {index !==
              steps.length - 1 && (
              <div
                className={cn(
                  "mx-5 h-[2px] flex-1 rounded-full",
                  completed
                    ? "bg-primary"
                    : "bg-[#E8E8E8]"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default OrderStepper;
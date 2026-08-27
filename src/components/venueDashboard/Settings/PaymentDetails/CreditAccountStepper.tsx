import { Check } from "lucide-react";

interface CreditAccountStepperProps {
  step: number;
  onStepClick?: (stepNumber: number) => void;
}

export default function CreditAccountStepper({
  step,
  onStepClick,
}: CreditAccountStepperProps) {
  const steps = [
    { id: 1, title: "Business Information" },
    { id: 2, title: "Director Information" },
    { id: 3, title: "Banking Details" },
    { id: 4, title: "Trade References" },
  ];

  return (
    <div className="w-full flex items-center justify-between font-cormorant">
      {steps.map((item, index) => {
        const completed = item.id < step;
        const active = item.id === step;
        const isClickable = Boolean(onStepClick && (completed || active));

        return (
          <div key={item.id} className="contents">
            <button
              type="button"
              disabled={!isClickable}
              onClick={() => isClickable && onStepClick?.(item.id)}
              className={`flex items-center gap-3 transition-all ${
                isClickable ? "cursor-pointer" : "cursor-default"
              }`}
            >
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-base transition-all duration-300 ${
                  active
                    ? "bg-[#013220] text-white shadow-md ring-4 ring-[#013220]/15"
                    : completed
                    ? "bg-[#E2EBE5] text-[#013220]"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {completed ? <Check size={18} className="text-[#013220] stroke-[2.5]" /> : item.id}
              </div>

              <span
                className={`text-sm sm:text-base font-semibold transition-colors hidden md:inline ${
                  active
                    ? "text-[#013220]"
                    : completed
                    ? "text-[#1E293B]"
                    : "text-gray-400 font-normal"
                }`}
              >
                {item.title}
              </span>
            </button>

            {index !== steps.length - 1 && (
              <div className="flex-1 mx-2 sm:mx-4 flex items-center justify-center">
                <div
                  className={`h-0.5 w-full transition-colors duration-300 ${
                    completed ? "bg-[#013220]" : "bg-gray-200"
                  }`}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
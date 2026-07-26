import { ChevronRight } from "lucide-react";
interface CreditAccountStepperProps {
    step: number;
}

export default function CreditAccountStepper({
    step,
}: CreditAccountStepperProps) {
    const steps = [
        {
            id: 1,
            title: "Business Information",
        },
        {
            id: 2,
            title: "Director",
        },
        {
            id: 3,
            title: "Banking Details",
        },
        {
            id: 4,
            title: "Trade References",
        },
    ];

    return (
        <div className="w-full flex items-center">

            {steps.map((item, index) => {
                const completed = item.id < step;
                const active = item.id === step;

                return (
                    <div
                        key={item.id}
                        className="contents"
                    >
                        {/* Step */}
                        <div
                            className={`flex-1 flex items-center ${index === 0
                                ? "justify-start"
                                : index === steps.length - 1
                                    ? "justify-end"
                                    : "justify-center"
                                } gap-4`}>
                            <div className={` w-10 h-10 rounded-3xl flex items- justify-center bg-gray-200 ${active ? "text-white bg-primary" : completed ? "" : ""}`} >
                                <span className="text-xl font-medium font-['Cormorant_Garamond'] leading-8">
                                    {item.id}
                                </span>
                            </div>

                            <span className={` text-base font-['Cormorant_Garamond'] leading-6 text-gray-600  ${active ? "font-semibold" : "font-normal"}  `} >
                                {item.title}
                            </span>
                        </div>

                        {/* Connector */}
                        {index !== steps.length - 1 && (
                            <div className="hidden lg:flex w-9 h-9 shrink-0 items-center justify-center">
                                <div
                                    className={`flex items-center -space-x-2 ${completed ? "text-ring" : "text-input"
                                        }`}
                                >
                                    <ChevronRight size={14} strokeWidth={2.5} />
                                    <ChevronRight size={14} strokeWidth={2.5} />
                                    <ChevronRight size={14} strokeWidth={2.5} />
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}

        </div>
    );
}
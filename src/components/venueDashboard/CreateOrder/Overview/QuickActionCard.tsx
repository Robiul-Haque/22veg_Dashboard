import {
    ArrowRight,
} from "lucide-react";
import type {
    LucideIcon,
} from "lucide-react";

import Card from "../../../ui/Card";
import Button from "../../../ui/Button";
import { cn } from "../../../../lib/cn";

interface Props {
    title: string;

    description: string;

    icon: LucideIcon;

    active?: boolean;

    buttonText: string;

    onClick: () => void;
}

const QuickActionCard = ({
    title,
    description,
    icon: Icon,
    active = false,
    buttonText,
    onClick,
}: Props) => {
    return (
        <Card className="flex h-full flex-col rounded-2xl border border-[#ECECEC] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex flex-1 flex-col">
                <div
                    className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-2xl",
                        active
                            ? "bg-primary/10"
                            : "bg-[#F7F7F7]"
                    )}
                >
                    <Icon
                        size={24}
                        className={
                            active
                                ? "text-primary"
                                : "text-[#363B54]"
                        }
                    />
                </div>

                <h3 className="mt-5 font-cormorant text-[26px] font-semibold leading-7 text-[#363B54]">
                    {title}
                </h3>

                <p className="mt-4 flex-1 text-[15px] leading-6 text-[#64748B]">
                    {description}
                </p>
            </div>

            <Button
                variant={
                    active ? "primary" : "secondary"
                }
                className="mt-6 h-10 w-full"
                onClick={onClick}
            >
                {buttonText}

                <ArrowRight
                    size={16}
                    className="ml-2"
                />
            </Button>
        </Card>
    );
};

export default QuickActionCard;
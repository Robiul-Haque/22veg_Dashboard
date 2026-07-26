import { ChevronDown } from "lucide-react";
import Button from "./Button";

interface Props {
    fromMonth: string;
    toMonth: string;
    onFromMonthChange: (value: string) => void;
    onToMonthChange: (value: string) => void;
    onSearch?: () => void;
}

const months = [
    "January 2026",
    "February 2026",
    "March 2026",
    "April 2026",
    "May 2026",
    "June 2026",
    "July 2026",
    "August 2026",
    "September 2026",
    "October 2026",
    "November 2026",
    "December 2026",
];

export default function MonthRangeFilter({
    fromMonth,
    toMonth,
    onFromMonthChange,
    onToMonthChange,
    onSearch,
}: Props) {
    return (
        <div className="self-stretch rounded-3xl bg-white p-6 flex flex-col lg:flex-row items-end gap-6 ">
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                {/* From */}
                <div className="flex flex-col gap-3">
                    <label className="text-primary font-medium ">
                        From Month
                    </label>

                    <div className="relative">
                        <select
                            value={fromMonth}
                            onChange={(e) => onFromMonthChange(e.target.value)}
                            className="h-12 w-full appearance-none rounded-2xl border border-black/10 bg-zinc-100 px-3 pr-10 text-base font-semibold"
                        >
                            {months.map((month) => (
                                <option key={month}>{month}</option>
                            ))}
                        </select>

                        <ChevronDown
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                            size={18}
                        />
                    </div>
                </div>

                {/* To */}
                <div className="flex flex-col gap-3">
                    <label className="text-base font-medium text-neutral-950">
                        To Month
                    </label>

                    <div className="relative">
                        <select
                            value={toMonth}
                            onChange={(e) => onToMonthChange(e.target.value)}
                            className="h-12 w-full appearance-none rounded-2xl border border-black/10 bg-zinc-100 px-3 pr-10 text-base font-semibold"
                        >
                            {months.map((month) => (
                                <option key={month}>{month}</option>
                            ))}
                        </select>

                        <ChevronDown
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                            size={18}
                        />
                    </div>
                </div>
            </div>

            <Button
                onClick={onSearch}
                className="bg-primary p-6"
            >
                Search
            </Button>
        </div>
    );
}
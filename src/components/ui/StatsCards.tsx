interface Props {
    items?: any[] | null;
}

export default function StatsCards({ items }: Props) {
    // Handle null, undefined, non-array
    const safeItems = Array.isArray(items) ? items : [];

    if (safeItems.length === 0) {
        return (
            <div className="rounded-3xl bg-white p-5 sm:p-6 border border-[#F4F4F4] shadow-xs font-cormorant">
                <div className="flex h-28 items-center justify-center rounded-2xl border border-dashed border-[#E5E7EB]">
                    <p className="text-sm sm:text-base text-[#64748B]">
                        No statistics available.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-3xl bg-white p-5 sm:p-6 border border-[#F4F4F4] shadow-xs font-cormorant text-left">
            <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
                {safeItems.map((item, index) => {
                    // Handle null/undefined item
                    const safeItem = item ?? {};

                    return (
                        <div
                            key={safeItem.id ?? index}
                            className="h-28 rounded-2xl border border-[#F0F0F0] bg-[#FAFAFA] px-5 sm:px-6 pt-5 sm:pt-6 shadow-2xs hover:border-forest-green/20 transition-colors"
                        >
                            <div className="flex flex-col gap-1">
                                <p className="text-sm sm:text-base font-semibold text-[#64748B] leading-snug">
                                    {safeItem.title ?? "--"}
                                </p>

                                <h3 className="text-2xl sm:text-[28px] font-bold text-[#0A0A0A] leading-tight">
                                    {safeItem.value ?? "--"}
                                </h3>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
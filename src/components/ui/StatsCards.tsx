interface Props {
    items?: any[] | null;
}

export default function StatsCards({ items }: Props) {
    // Handle null, undefined, non-array
    const safeItems = Array.isArray(items) ? items : [];

    if (safeItems.length === 0) {
        return (
            <div className="rounded-3xl bg-white p-6">
                <div className="flex h-28 items-center justify-center rounded-3xl border border-dashed border-zinc-200">
                    <p className="text-sm text-neutral-500">
                        No statistics available.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-3xl bg-white p-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {safeItems.map((item, index) => {
                    // Handle null/undefined item
                    const safeItem = item ?? {};

                    return (
                        <div
                            key={safeItem.id ?? index}
                            className="h-28 rounded-3xl border border-zinc-100 px-6 pt-6"
                        >
                            <div className="flex flex-col gap-1">
                                <p className="text-base font-medium text-neutral-600">
                                    {safeItem.title ?? "--"}
                                </p>

                                <h3 className="text-2xl font-semibold text-neutral-900">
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
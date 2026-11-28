export interface TableSkeletonProps {
  rowCount?: number;
  showFilters?: boolean;
  showKpis?: boolean;
  kpiCount?: number;
  className?: string;
}

export const TableSkeleton = ({
  rowCount = 6,
  showFilters = true,
  showKpis = false,
  kpiCount = 3,
  className = "",
}: TableSkeletonProps) => {
  return (
    <div className={`space-y-4 sm:space-y-6 font-cormorant animate-pulse ${className}`} aria-busy="true">
      {/* 1. Optional KPI Cards */}
      {showKpis && (
        <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${Math.min(kpiCount, 4)} gap-4 sm:gap-6`}>
          {Array.from({ length: kpiCount }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-6 border border-[#F4F4F4] shadow-xs flex flex-col justify-between min-h-[140px] space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="h-4 w-28 bg-[#E9EBE8] rounded-md" />
                <div className="w-10 h-10 rounded-xl bg-[#F0F2EE]" />
              </div>
              <div className="h-8 w-24 bg-[#DCE0D9] rounded-lg" />
              <div className="h-3.5 w-36 bg-[#E9EBE8] rounded-md" />
            </div>
          ))}
        </div>
      )}

      {/* 2. Main Table Container Card */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-[#F4F4F4] shadow-xs space-y-6">
        {/* Filter & Search Bar Skeleton */}
        {showFilters && (
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#F4F4F4]">
            <div className="flex items-center gap-2">
              <div className="h-9 w-28 bg-[#E9EBE8] rounded-xl" />
              <div className="h-9 w-24 bg-[#F0F2EE] rounded-xl" />
              <div className="h-9 w-24 bg-[#F0F2EE] rounded-xl" />
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="h-9 w-full sm:w-56 bg-[#F0F2EE] rounded-xl" />
              <div className="h-9 w-28 bg-[#E9EBE8] rounded-xl" />
            </div>
          </div>
        )}

        {/* Table Rows Skeleton */}
        <div className="overflow-x-auto">
          <div className="min-w-[700px] space-y-3">
            {/* Table Header Row */}
            <div className="grid grid-cols-6 gap-4 px-4 py-3 bg-[#F8F9FA] rounded-xl">
              <div className="h-4 w-20 bg-[#DCE0D9] rounded" />
              <div className="h-4 w-16 bg-[#DCE0D9] rounded" />
              <div className="h-4 w-28 bg-[#DCE0D9] rounded" />
              <div className="h-4 w-14 bg-[#DCE0D9] rounded" />
              <div className="h-4 w-20 bg-[#DCE0D9] rounded" />
              <div className="h-4 w-16 bg-[#DCE0D9] rounded justify-self-end" />
            </div>

            {/* Body Rows */}
            {Array.from({ length: rowCount }).map((_, idx) => (
              <div
                key={idx}
                className="grid grid-cols-6 items-center gap-4 px-4 py-4 rounded-xl border border-[#F4F4F4] bg-[#FCFCFA]/60"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#E9EBE8] shrink-0" />
                  <div className="h-4 w-24 bg-[#E9EBE8] rounded" />
                </div>
                <div className="h-4 w-16 bg-[#F0F2EE] rounded" />
                <div className="h-4 w-32 bg-[#E9EBE8] rounded" />
                <div className="h-4 w-10 bg-[#F0F2EE] rounded" />
                <div className="h-6 w-20 bg-[#E2E8E0] rounded-full" />
                <div className="flex items-center justify-end gap-2">
                  <div className="w-7 h-7 rounded-lg bg-[#E9EBE8]" />
                  <div className="w-7 h-7 rounded-lg bg-[#E9EBE8]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableSkeleton;

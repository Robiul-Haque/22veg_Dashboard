export interface DashboardSkeletonProps {
  showHero?: boolean;
  kpiCount?: number;
  rowCount?: number;
  className?: string;
}

export const DashboardSkeleton = ({
  showHero = true,
  kpiCount = 4,
  rowCount = 4,
  className = "",
}: DashboardSkeletonProps) => {
  return (
    <div className={`space-y-6 font-cormorant animate-pulse ${className}`} aria-busy="true">
      {/* 1. Dashboard Greeting / Hero Skeleton */}
      {showHero && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F4F4F4] shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="h-8 w-64 bg-[#DCE0D9] rounded-xl" />
              <div className="h-4 w-80 bg-[#E9EBE8] rounded-md" />
            </div>
            <div className="h-11 w-44 bg-[#E2E8E0] rounded-xl" />
          </div>

          {/* 4 Stat Cards in Hero */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-2">
            {Array.from({ length: kpiCount }).map((_, idx) => (
              <div
                key={idx}
                className="bg-[#FAFAF8] border border-[#F0F0EE] rounded-2xl p-5 flex flex-col justify-between min-h-[135px] space-y-3"
              >
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-[#E9EBE8] shrink-0" />
                  <div className="space-y-2 flex-1">
                    <div className="h-3.5 w-20 bg-[#E0E2DE] rounded" />
                    <div className="h-6 w-16 bg-[#D4D8D0] rounded-lg" />
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1 border-t border-[#F0F0EE]">
                  <div className="h-3 w-12 bg-[#E2E8E0] rounded-full" />
                  <div className="h-3 w-24 bg-[#E9EBE8] rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Recent Orders Section Skeleton */}
      <div className="bg-white rounded-3xl p-6 border border-[#F4F4F4] shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#F4F4F4]">
          <div className="space-y-1.5">
            <div className="h-6 w-36 bg-[#DCE0D9] rounded-lg" />
            <div className="h-3.5 w-52 bg-[#E9EBE8] rounded" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-9 w-48 bg-[#F0F2EE] rounded-xl" />
            <div className="h-9 w-28 bg-[#F0F2EE] rounded-xl" />
            <div className="h-9 w-32 bg-[#E2E8E0] rounded-xl" />
          </div>
        </div>

        {/* List of Order Rows */}
        <div className="space-y-3.5">
          {Array.from({ length: rowCount }).map((_, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl border border-[#F4F4F4] bg-[#FCFCFA]/80 flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E9EBE8] shrink-0" />
                <div className="space-y-1.5">
                  <div className="h-4 w-28 bg-[#DCE0D9] rounded" />
                  <div className="h-3 w-36 bg-[#E9EBE8] rounded" />
                </div>
              </div>
              <div className="h-4 w-20 bg-[#F0F2EE] rounded" />
              <div className="h-6 w-24 bg-[#E2E8E0] rounded-full" />
              <div className="h-5 w-16 bg-[#DCE0D9] rounded" />
              <div className="h-9 w-28 bg-[#E9EBE8] rounded-xl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardSkeleton;

export interface CardGridSkeletonProps {
  cardCount?: number;
  className?: string;
}

export const CardGridSkeleton = ({
  cardCount = 8,
  className = "",
}: CardGridSkeletonProps) => {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-pulse ${className}`} aria-busy="true">
      {Array.from({ length: cardCount }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-3xl p-5 border border-[#F4F4F4] shadow-xs flex flex-col justify-between space-y-4"
        >
          {/* Image placeholder */}
          <div className="w-full h-40 bg-[#E9EBE8] rounded-2xl" />

          {/* Details */}
          <div className="space-y-2">
            <div className="h-4 w-3/4 bg-[#DCE0D9] rounded-md" />
            <div className="h-3 w-1/2 bg-[#E9EBE8] rounded-md" />
          </div>

          {/* Footer price & button */}
          <div className="flex items-center justify-between pt-2 border-t border-[#F4F4F4]">
            <div className="h-5 w-16 bg-[#DCE0D9] rounded" />
            <div className="h-8 w-24 bg-[#E2E8E0] rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default CardGridSkeleton;

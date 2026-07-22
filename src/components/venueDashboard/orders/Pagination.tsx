import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../../../lib/cn";

interface Props {
  currentPage: number;
  totalPages: number;
  onChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onChange,
}: Props) => {
  if (totalPages <= 1) return null;

  const getPages = () => {
    if (totalPages <= 7) {
      return Array.from(
        { length: totalPages },
        (_, i) => i + 1
      );
    }

    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, "...", totalPages];
    }

    if (currentPage >= totalPages - 3) {
      return [
        1,
        "...",
        totalPages - 4,
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  return (
    <nav
      className="mt-8 flex items-center justify-center gap-2"
      aria-label="Pagination"
    >
      <button
        type="button"
        aria-label="Previous page"
        disabled={currentPage === 1}
        onClick={() => onChange(currentPage - 1)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#363B54] transition-all duration-200 hover:border-primary hover:bg-primary/5 disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronLeft size={18} />
      </button>

      {getPages().map((page, index) =>
        page === "..." ? (
          <span
            key={`ellipsis-${index}`}
            className="flex h-10 w-10 items-center justify-center text-sm font-medium text-[#94A3B8]"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            aria-current={
              page === currentPage ? "page" : undefined
            }
            onClick={() => onChange(Number(page))}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-200",
              page === currentPage
                ? "border-primary bg-primary text-white shadow-sm"
                : "border-[#E5E7EB] bg-white text-[#363B54] hover:border-primary hover:bg-primary/5"
            )}
          >
            {page}
          </button>
        )
      )}

      <button
        type="button"
        aria-label="Next page"
        disabled={currentPage === totalPages}
        onClick={() => onChange(currentPage + 1)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#363B54] transition-all duration-200 hover:border-primary hover:bg-primary/5 disabled:pointer-events-none disabled:opacity-40"
      >
        <ChevronRight size={18} />
      </button>
    </nav>
  );
};

export default Pagination;
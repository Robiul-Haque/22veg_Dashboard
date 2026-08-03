import { Download, Eye } from "lucide-react";
import { cn } from "../../../lib/cn";

interface Props {
  onView: () => void;
  onDownload: () => void;
  className?: string;
}

/**
 * View PDF / Download PDF icon actions used in table Action columns.
 *
 * Hover state follows the shared design language: a subtle deep-blue tint
 * (background #EFF6FF, border #BFDBFE, icon #1D4ED8) plus a small scale-up
 * animation (1 → 1.05).
 */
const pdfActionClass = cn(
  "flex h-9 w-9 items-center justify-center rounded-lg",
  "border border-[#E9E9E9] bg-white text-[#64748B]",
  "transition-all duration-200 ease-out cursor-pointer",
  "hover:scale-105 hover:bg-[#EFF6FF] hover:border-[#BFDBFE] hover:text-[#1D4ED8]",
  "active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/30",
);

const PdfActions = ({ onView, onDownload, className }: Props) => {
  return (
    <>
      <button
        type="button"
        onClick={onView}
        title="View PDF"
        aria-label="View PDF"
        className={cn(pdfActionClass, className)}
      >
        <Eye className="h-4 w-4 shrink-0" />
      </button>

      <button
        type="button"
        onClick={onDownload}
        title="Download PDF"
        aria-label="Download PDF"
        className={cn(pdfActionClass, className)}
      >
        <Download className="h-4 w-4 shrink-0" />
      </button>
    </>
  );
};

export default PdfActions;

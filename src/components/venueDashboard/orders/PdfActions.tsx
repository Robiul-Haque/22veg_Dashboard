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
 * Hover state follows the deep green brand design language:
 * background #EDF8F2, border #A7F3D0, icon #013220, plus scale animation (1 -> 1.05).
 */
export const pdfActionClass = cn("flex h-9 w-9 items-center justify-center rounded-lg", "border border-[#013220]/20 bg-white text-[#013220]", "transition-all duration-200 ease-out cursor-pointer", "hover:scale-108 hover:bg-[#E8F5EE] hover:border-[#013220]/40 hover:text-[#013220]", "active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#013220]/30");

const PdfActions = ({ onView, onDownload, className }: Props) => {
  return (
    <div className="flex items-center justify-center gap-2">
      <button
        type="button"
        onClick={onView}
        title="View"
        aria-label="View"
        className={cn(pdfActionClass, className)}
      >
        <Eye className="h-4 w-4 shrink-0 transition-colors" />
      </button>

      <button
        type="button"
        onClick={onDownload}
        title="Download PDF"
        aria-label="Download PDF"
        className={cn(pdfActionClass, className)}
      >
        <Download className="h-4 w-4 shrink-0 transition-colors" />
      </button>
    </div>
  );
};

export default PdfActions;
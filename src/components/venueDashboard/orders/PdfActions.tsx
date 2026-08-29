import { Download, Eye } from "lucide-react";
import { cn } from "../../../lib/cn";

interface Props {
  onView: () => void;
  onDownload: () => void;
  className?: string;
  showText?: boolean;
}

export const pdfActionClass = cn("inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg border", "border-[#013220]/20 bg-white text-[#013220]", "hover:bg-[#E8F5EE] hover:border-[#013220] hover:text-[#013220] hover:shadow-xs", "transition-colors duration-200 cursor-pointer font-cormorant text-xs font-semibold select-none shrink-0");

const PdfActions = ({ onView, onDownload, className, showText = true }: Props) => {
  return (
    <div className={cn("flex items-center justify-center gap-1.5 sm:gap-2 shrink-0", className)}>
      <button
        type="button"
        onClick={onView}
        title="View Invoice"
        aria-label="View Invoice"
        className={pdfActionClass}
      >
        <Eye className="h-3.5 w-3.5 shrink-0 text-[#013220] transition-colors" />
        {showText && <span className="font-semibold text-xs text-[#013220]">View</span>}
      </button>

      <button
        type="button"
        onClick={onDownload}
        title="Download PDF"
        aria-label="Download PDF"
        className={pdfActionClass}
      >
        <Download className="h-3.5 w-3.5 shrink-0 text-[#013220] transition-colors" />
        {showText && <span className="font-semibold text-xs text-[#013220]">PDF</span>}
      </button>
    </div>
  );
};

export default PdfActions;
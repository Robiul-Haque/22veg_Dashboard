import PdfActions from "../../venueDashboard/orders/PdfActions";
import { formatCurrency } from "../../../utils/orderHelpers";
import type { StatementRecord } from "../../../types/statement";

interface Props {
  record: StatementRecord;
  onView?: (record: StatementRecord) => void;
  onPdf?: (record: StatementRecord) => void;
}

export default function SupplierStatementCard({ record, onView, onPdf }: Props) {
  const customerName =
    record.venueName ||
    record.venue?.company?.tradingName ||
    record.venue?.company?.companyName ||
    record.venue?.fullName ||
    "-";

  const formattedSpent =
    typeof record.monthlySpent === "number"
      ? formatCurrency(record.monthlySpent)
      : typeof record.monthlySpent === "string" && !record.monthlySpent.includes("£") && !isNaN(Number(record.monthlySpent))
      ? formatCurrency(Number(record.monthlySpent))
      : record.monthlySpent || "-";

  return (
    <tr className="group border-b border-[#F0F0F0] hover:bg-[#FAFAFA] transition-colors duration-150 last:border-b-0">
      {/* Customer / Venue Name */}
      <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-left font-medium text-neutral-dark whitespace-nowrap font-cormorant text-sm sm:text-base truncate max-w-[220px]">
        <span className="text-[#0A0A0A] font-semibold">{customerName}</span>
      </td>

      {/* Statement Month */}
      <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-center text-[#64748B] whitespace-nowrap font-cormorant text-sm sm:text-base">
        {record.statementMonth || "-"}
      </td>

      {/* Total Invoices */}
      <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-center text-[#64748B] whitespace-nowrap font-cormorant text-sm sm:text-base">
        {record.totalInvoices || "-"}
      </td>

      {/* Monthly Total Spent / Revenue */}
      <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-center font-semibold text-neutral-dark whitespace-nowrap font-cormorant text-sm sm:text-base">
        {formattedSpent}
      </td>

      {/* Credit Notes */}
      <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-center text-[#64748B] whitespace-nowrap font-cormorant text-sm sm:text-base">
        {record.creditNotes ?? 0}
      </td>

      {/* Actions */}
      <td className="px-4 sm:px-6 pr-6 sm:pr-8 py-3.5 sm:py-4 text-right align-middle">
        <div className="flex items-center justify-end">
          <PdfActions
            onView={() => onView?.(record)}
            onDownload={() => onPdf?.(record)}
          />
        </div>
      </td>
    </tr>
  );
}

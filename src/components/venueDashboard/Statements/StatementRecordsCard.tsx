import { Eye, FileText } from "lucide-react";

interface Props {
  record: any;
  onView?: (record: any) => void;
  onPdf?: (record: any) => void;
}

export default function StatementRecordsCard({ record, onView, onPdf }: Props) {
  return (
    <tr className="border-b border-zinc-100">
      <td className="h-16 px-4 text-center">
        {record?.supplierName ?? "-"}
      </td>

      <td className="px-4 text-center">
        {record?.statementMonth ?? "-"}
      </td>

      <td className="px-4 text-center">
        {record?.totalInvoices ?? "-"}
      </td>

      <td className="px-4 text-center">
        {record?.monthlySpent ?? "-"}
      </td>

      <td className="px-4 text-center">
        {record?.creditNotes ?? "-"}
      </td>

      <td className="px-4">
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onView?.(record)}
            title="View Statement"
            aria-label="View Statement"
            className="btn-table-action"
          >
            <Eye className="h-4.5 w-4.5 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onPdf?.(record)}
            title="Download PDF"
            aria-label="Download PDF"
            className="btn-table-action"
          >
            <FileText className="h-4.5 w-4.5 shrink-0" />
          </button>
        </div>
      </td>
    </tr>
  );
}
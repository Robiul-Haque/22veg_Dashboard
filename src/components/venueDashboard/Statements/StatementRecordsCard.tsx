import { Eye, FileText } from "lucide-react";

interface Props {
  record: any;
  onView?: (record: any) => void;
  onPdf?: (record: any) => void;
}

export default function StatementRecordsCard({
  record,
  onView,
  onPdf,
}: Props) {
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
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={() => onView?.(record)}
            className="flex items-center gap-2 text-emerald-950 font-semibold"
          >
            <Eye size={16} />
            View
          </button>

          <button
            onClick={() => onPdf?.(record)}
            className="flex items-center gap-2 text-emerald-950 font-semibold"
          >
            <FileText size={16} />
            PDF
          </button>
        </div>
      </td>
    </tr>
  );
}
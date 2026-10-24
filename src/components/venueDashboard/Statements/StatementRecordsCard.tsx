import PdfActions from "../orders/PdfActions";

interface Props {
  record: any;
  onView?: (record: any) => void;
  onPdf?: (record: any) => void;
}

export default function StatementRecordsCard({ record, onView, onPdf }: Props) {
  return (
    <tr className="group border-b border-[#F0F0F0] hover:bg-[#FAFAFA] transition-colors duration-150 last:border-b-0">
      <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-left font-medium text-neutral-dark whitespace-nowrap font-cormorant text-sm sm:text-base truncate">
        {record?.supplierName ?? "-"}
      </td>

      <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-center text-[#64748B] whitespace-nowrap font-cormorant text-sm sm:text-base">
        {record?.statementMonth ?? "-"}
      </td>

      <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-center text-[#64748B] whitespace-nowrap font-cormorant text-sm sm:text-base">
        {record?.totalInvoices ?? "-"}
      </td>

      <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-center font-semibold text-neutral-dark whitespace-nowrap font-cormorant text-sm sm:text-base">
        {record?.monthlySpent ?? "-"}
      </td>

      <td className="px-4 sm:px-6 py-3.5 sm:py-4 text-center text-[#64748B] whitespace-nowrap font-cormorant text-sm sm:text-base">
        {record?.creditNotes ?? "-"}
      </td>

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
import { useState } from "react";
import { generateInvoicePDF, printInvoicePDF } from "../../../lib/generateInvoicePDF";
import { toVenueInvoiceRecordMock } from "../../../lib/orderPdf";
import InvoicePreviewModal from "../../ui/InvoicePreviewModal";
import PdfActions from "../orders/PdfActions";
import { FileText } from "lucide-react";

interface Props {
  data: any[];
}

const columns = [
  {
    key: "invoiceId",
    label: "Invoice ID",
  },
  {
    key: "type",
    label: "Type",
  },
  {
    key: "date",
    label: "Date",
  },
  {
    key: "amount",
    label: "Amount",
  },
];

export default function InvoiceRecords({ data }: Props) {
  const [selectedInvoice, setSelectedInvoice] = useState<any | null>(null);

  const handleDownloadPDF = (invoiceData: any) => {
    generateInvoicePDF(toVenueInvoiceRecordMock(invoiceData));
  };

  const handlePrintPDF = (invoiceData: any) => {
    printInvoicePDF(toVenueInvoiceRecordMock(invoiceData));
  };

  return (
    <>
      <div className="rounded-3xl border border-[#F4F4F4] bg-white p-4 sm:p-6 shadow-xs font-cormorant text-left">
        <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs">
          <div className="overflow-x-auto scrollbar-none">
            <table className="table-fixed w-full min-w-175 border-separate border-spacing-0 text-left">
              <colgroup>
                <col className="w-[25%]" />
                <col className="w-[25%]" />
                <col className="w-[25%]" />
                <col className="w-[15%]" />
                <col className="w-[10%]" />
              </colgroup>
              <thead>
                <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                  {columns.map((column) => (
                    <th
                      key={column.key}
                      className="px-4 sm:px-6 py-3.5 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] text-left"
                    >
                      {column.label}
                    </th>
                  ))}

                  <th className="px-4 sm:px-6 py-3.5 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] text-center">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {data.map((invoice) => (
                  <tr
                    key={invoice.id}
                    className="border-b border-[#F0F0F0] hover:bg-[#F9FAFB]/80 transition-colors duration-150"
                  >
                    <td className="px-6 py-4 sm:py-5 text-sm sm:text-base text-[#363B54] font-normal tabular-nums">
                      {invoice.invoiceId}
                    </td>
                    <td className="px-6 py-4 sm:py-5 text-sm sm:text-base text-[#363B54] font-normal">
                      {invoice.type}
                    </td>
                    <td className="px-6 py-4 sm:py-5 text-sm sm:text-base text-[#363B54] font-normal whitespace-nowrap">
                      {invoice.date}
                    </td>
                    <td className="px-6 py-4 sm:py-5 text-sm sm:text-base text-[#363B54] font-normal tabular-nums whitespace-nowrap">
                      {invoice.amount}
                    </td>
                    <td className="px-6 py-4 sm:py-5" onClick={(e) => e.stopPropagation()}>
                      <PdfActions
                        onView={() => setSelectedInvoice(invoice)}
                        onDownload={() => handleDownloadPDF(invoice)}
                      />
                    </td>
                  </tr>
                ))}

                {!data.length && (
                  <tr>
                    <td colSpan={5}>
                      <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="w-12 h-12 rounded-full bg-[#F3F4F6] flex items-center justify-center mb-3">
                          <FileText className="w-6 h-6 text-[#9CA3AF]" />
                        </div>
                        <p className="font-cormorant text-xl font-medium text-[#374151]">
                          No invoices found
                        </p>
                        <p className="font-cormorant text-base text-[#9CA3AF] mt-1">
                          There are no invoices matching this filter.
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Invoice View Modal */}
      {selectedInvoice && (
        <InvoicePreviewModal
          title={`Invoice Preview — ${selectedInvoice.invoiceNumber || selectedInvoice.invoiceId}`}
          invoice={toVenueInvoiceRecordMock(selectedInvoice)}
          onDownload={() => handleDownloadPDF(selectedInvoice)}
          onPrint={() => handlePrintPDF(selectedInvoice)}
          onClose={() => setSelectedInvoice(null)}
        />
      )}
    </>
  );
}
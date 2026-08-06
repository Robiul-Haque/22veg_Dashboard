import { useState } from "react";
import { Download, Eye } from "lucide-react";
import { generateInvoicePDF, printInvoicePDF } from "../../../lib/generateInvoicePDF";
import { toVenueInvoiceRecordMock } from "../../../lib/orderPdf";
import InvoicePreviewModal from "../../ui/InvoicePreviewModal";

interface Props {
  data: any[];
}

const columns = [
  {
    key: "invoiceNumber",
    label: "Invoice Number",
  },
  {
    key: "orderNumber",
    label: "Order Number",
  },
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
      <div className="overflow-x-auto rounded-2xl border border-zinc-100 bg-white lg:block">
        <table className="min-w-full">
          <thead>
            <tr className="bg-zinc-100">
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-4 text-left text-base font-semibold"
                >
                  {column.label}
                </th>
              ))}

              <th className="px-6 py-4 text-center text-base font-semibold">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {data.map((invoice) => (
              <tr
                key={invoice.id}
                className="border-t border-zinc-100 hover:bg-zinc-50"
              >
                <td className="px-6 py-5">{invoice.invoiceNumber}</td>
                <td className="px-6 py-5">{invoice.orderNumber}</td>
                <td className="px-6 py-5">{invoice.invoiceId}</td>
                <td className="px-6 py-5">{invoice.type}</td>
                <td className="px-6 py-5">{invoice.date}</td>
                <td className="px-6 py-5">{invoice.amount}</td>
                <td className="px-6 py-5">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedInvoice(invoice)}
                      title="View Invoice"
                      aria-label="View Invoice"
                      className="btn-table-action"
                    >
                      <Eye className="h-4.5 w-4.5 shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadPDF(invoice)}
                      title="Download PDF"
                      aria-label="Download PDF"
                      className="btn-table-action"
                    >
                      <Download className="h-4.5 w-4.5 shrink-0" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {!data.length && (
              <tr>
                <td colSpan={7} className="py-10 text-center text-neutral-500">
                  No invoices found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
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
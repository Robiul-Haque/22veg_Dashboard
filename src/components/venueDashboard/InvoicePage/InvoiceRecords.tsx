import { useState } from "react";
import { Download, Eye, X } from "lucide-react";
import { generateInvoicePDF } from "../../../lib/generateInvoicePDF";
import { MOCK_INVOICE } from "../../../data/mockHelpSupport";
import Invoice from "../../ui/Invoice";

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
    generateInvoicePDF({
      ...MOCK_INVOICE,
      invoiceNumber: invoiceData?.invoiceId || MOCK_INVOICE.invoiceNumber,
      date: invoiceData?.date || MOCK_INVOICE.date,
    });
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
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center pb-4 mb-4 border-b border-gray-100">
              <h2 className="text-xl font-bold text-[#013220]">
                Invoice Preview — {selectedInvoice.invoiceId}
              </h2>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleDownloadPDF(selectedInvoice)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#013220] text-white rounded-lg text-sm font-medium hover:bg-[#01422b] transition-colors cursor-pointer"
                >
                  <Download size={16} />
                  Download PDF
                </button>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto flex justify-center bg-gray-50 p-4 rounded-xl">
              <Invoice
                invoice={{
                  ...MOCK_INVOICE,
                  invoiceNumber: selectedInvoice.invoiceId,
                  date: selectedInvoice.date,
                }}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
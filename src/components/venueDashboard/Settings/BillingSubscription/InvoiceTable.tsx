import type { BillingInvoiceItem } from "../../../../types/supplierSettings";
import InvoiceStatusBadge from "../../../ui/InvoiceStatusBadge";

interface InvoiceTableProps {
  invoices: BillingInvoiceItem[];
}

export default function InvoiceTable({ invoices }: InvoiceTableProps) {
  if (!invoices.length) return (<div className="rounded-xl border border-gray-100 bg-white p-6 text-center text-gray-500">No invoices found.</div>);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs font-cormorant">
      <div className="overflow-x-auto scrollbar-none">
        <table className="table-fixed w-full min-w-125 border-separate border-spacing-0 text-left">
          <colgroup>
            <col className="w-[25%]" />
            <col className="w-[25%]" />
            <col className="w-[25%]" />
            <col className="w-[25%]" />
          </colgroup>
          <thead>
            <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
              <th className="px-4 sm:px-6 py-3.5 text-left font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">
                Id
              </th>

              <th className="px-4 sm:px-6 py-3.5 text-left font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">
                Date
              </th>

              <th className="px-4 sm:px-6 py-3.5 text-left font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">
                Amount
              </th>

              <th className="px-4 sm:px-6 py-3.5 text-left font-cormorant text-xs sm:text-sm font-bold text-[#363B54] whitespace-nowrap">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {invoices.map((invoice) => (
              <tr
                key={invoice.id}
                className="border-t border-gray-100"
              >
                <td className="px-6 py-5">
                  {invoice.id}
                </td>

                <td className="px-6 py-5">
                  {invoice.date}
                </td>

                <td className="px-6 py-5 font-medium">
                  {invoice.amount}
                </td>

                <td className="px-6 py-5">
                  <InvoiceStatusBadge
                    status={invoice.status}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
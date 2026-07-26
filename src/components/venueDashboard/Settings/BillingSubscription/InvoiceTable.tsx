import type { InvoiceRecord } from "../../../../data/mockBillingSubscription";
import InvoiceStatusBadge from "../../../ui/InvoiceStatusBadge";


interface InvoiceTableProps {
  invoices: InvoiceRecord[];
}

export default function InvoiceTable({
  invoices,
}: InvoiceTableProps) {
  if (!invoices.length) {
    return (
      <div className="rounded-xl border border-gray-100 bg-white p-6 text-center text-gray-500">
        No invoices found.
      </div>
    );
  }

  return (
    <>
      {/* Desktop */}
      <div className="hidden overflow-hidden rounded-xl border border-gray-100 lg:block">
        <table className="min-w-full">
          <thead className="bg-zinc-100">
            <tr>
              <th className="px-6 py-4 text-left text-base font-medium">
                ID
              </th>

              <th className="px-6 py-4 text-left text-base font-medium">
                Date
              </th>

              <th className="px-6 py-4 text-left text-base font-medium">
                Amount
              </th>

              <th className="px-6 py-4 text-left text-base font-medium">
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

      {/* Mobile */}
      <div className="space-y-4 lg:hidden">
        {invoices.map((invoice) => (
          <div
            key={invoice.id}
            className="rounded-xl border border-gray-100 bg-white p-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold">
                {invoice.id}
              </span>

              <InvoiceStatusBadge
                status={invoice.status}
              />
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">
                  Date
                </span>

                <span>{invoice.date}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">
                  Amount
                </span>

                <span className="font-medium">
                  {invoice.amount}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
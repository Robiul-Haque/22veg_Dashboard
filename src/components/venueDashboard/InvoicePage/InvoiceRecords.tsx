import { Download, Eye } from "lucide-react";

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
  return (
    <div className="hidden overflow-x-auto rounded-2xl border border-zinc-100 bg-white lg:block">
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
              <td className="px-6 py-5">
                {invoice.invoiceId}
              </td>

              <td className="px-6 py-5">
                {invoice.type}
              </td>

              <td className="px-6 py-5">
                {invoice.date}
              </td>

              <td className="px-6 py-5">
                {invoice.amount}
              </td>

              <td className="px-6 py-5">
                <div className="flex items-center justify-center gap-5">
                  <button className="flex items-center gap-2 font-medium hover:text-primary">
                    <Eye size={18} />
                    View
                  </button>

                  <button className="flex items-center gap-2 font-medium hover:text-primary">
                    <Download size={18} />
                    PDF
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {!data.length && (
            <tr>
              <td
                colSpan={5}
                className="py-10 text-center text-neutral-500"
              >
                No invoices found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
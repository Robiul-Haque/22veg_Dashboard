import { Download, Eye } from "lucide-react";

interface Props {
  data: any[];
}

export default function InvoiceRecordsCard({ data }: Props) {
  return (
    <div className="space-y-4 lg:hidden">
      {data.map((invoice) => (
        <div
          key={invoice.id}
          className="rounded-2xl border border-zinc-100 bg-white p-5"
        >
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-neutral-500">Invoice Number</span>
              <span className="font-medium">
                {invoice.invoiceNumber}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-neutral-500">Order Number</span>
              <span className="font-medium">
                {invoice.orderNumber}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-neutral-500">Invoice ID</span>
              <span className="font-medium">
                {invoice.invoiceId}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-neutral-500">Type</span>
              <span>{invoice.type}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-neutral-500">Date</span>
              <span>{invoice.date}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-neutral-500">Amount</span>
              <span className="font-semibold">
                {invoice.amount}
              </span>
            </div>
          </div>

          <div className="mt-5 flex gap-3">
            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 py-2 hover:bg-zinc-50">
              <Eye size={18} />
              View
            </button>

            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-zinc-200 py-2 hover:bg-zinc-50">
              <Download size={18} />
              PDF
            </button>
          </div>
        </div>
      ))}

      {!data.length && (
        <div className="rounded-2xl bg-white p-10 text-center text-neutral-500">
          No invoices found.
        </div>
      )}
    </div>
  );
}
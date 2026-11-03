import React from "react";
import StatementRecordsCard from "./StatementRecordsCard";

interface Props {
  records: any;
  onView?: (record: any) => void;
  onPdf?: (record: any) => void;
  pagination?: React.ReactNode;
}

const columns = [
  { label: "Suppliers Name", width: "w-48", align: "text-left" },
  { label: "Statement Date/Month", width: "w-40", align: "text-center" },
  { label: "Total Invoices (For The Month)", width: "w-48", align: "text-center" },
  { label: "Monthly Total Spent", width: "w-40", align: "text-center" },
  { label: "Credit Notes", width: "w-32", align: "text-center" },
  { label: "Action", width: "w-36", align: "text-right pr-6 sm:pr-8" },
];

export default function StatementRecords({ records, onView, onPdf, pagination }: Props) {
  const hasRecords = Array.isArray(records) && records.length > 0;

  const totalInvoicesCount = hasRecords
    ? records.reduce((sum: number, r: any) => sum + (parseInt(String(r.totalInvoices || "0").replace(/[^0-9]/g, ""), 10) || 0), 0)
    : 0;
  const totalSpentNum = hasRecords
    ? records.reduce((sum: number, r: any) => sum + (parseFloat(String(r.monthlySpent || "0").replace(/[^0-9.]/g, "")) || 0), 0)
    : 0;
  const totalCreditNotesCount = hasRecords
    ? records.reduce((sum: number, r: any) => sum + (parseInt(String(r.creditNotes || "0").replace(/[^0-9]/g, ""), 10) || 0), 0)
    : 0;
  const formattedTotalSpent = `£${totalSpentNum.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="rounded-3xl border border-[#F4F4F4] bg-white p-5 sm:p-6 shadow-xs font-cormorant text-left space-y-4">
      <h2 className="font-cormorant text-xl sm:text-2xl font-bold text-[#0A0A0A] tracking-tight">
        Statement Records
      </h2>

      <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs min-h-75">
        <div className="overflow-x-auto scrollbar-none">
          <table className="table-fixed w-full min-w-195 border-separate border-spacing-0 font-cormorant text-left">
            <colgroup>
              <col className="w-[21%]" />
              <col className="w-[14%]" />
              <col className="w-[18%]" />
              <col className="w-[16%]" />
              <col className="w-[11%]" />
              <col className="w-[20%]" />
            </colgroup>
            <thead>
              <tr className="bg-[#F8F9FA] border-b border-[#F0F0F0]">
                {columns.map((col, index) => (
                  <th
                    key={index}
                    className={`px-4 sm:px-6 py-3.5 font-cormorant text-xs sm:text-sm font-bold text-[#363B54] ${col.align}`}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {hasRecords ? (
                records.map((record: any, index: number) => (
                  <StatementRecordsCard
                    key={record?.id ?? index}
                    record={record}
                    onView={onView}
                    onPdf={onPdf}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-sm font-cormorant text-[#94A3B8]">
                    No statement records available for this filter.
                  </td>
                </tr>
              )}
            </tbody>

            {hasRecords && (
              <tfoot>
                <tr className="bg-[#F8F9FA] border-t-2 border-[#CBD5E1] font-bold">
                  <td className="px-4 sm:px-6 py-4 text-left font-bold text-neutral-dark whitespace-nowrap text-sm sm:text-base">
                    Total for the Month
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-center text-[#64748B] whitespace-nowrap text-sm sm:text-base">
                    {records[0]?.statementMonth || "-"}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-center font-bold text-neutral-dark whitespace-nowrap text-sm sm:text-base">
                    {totalInvoicesCount}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-center font-bold text-[#013220] whitespace-nowrap text-base sm:text-lg">
                    {formattedTotalSpent}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-center font-bold text-neutral-dark whitespace-nowrap text-sm sm:text-base">
                    {totalCreditNotesCount}
                  </td>
                  <td className="px-4 sm:px-6 py-4 text-right pr-6 sm:pr-8 text-xs text-[#64748B] italic">
                    Monthly Total
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {pagination}
    </div>
  );
}
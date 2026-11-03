import React from "react";
import SupplierStatementCard from "./SupplierStatementCard";
import type { StatementRecord } from "../../../types/statement";

interface Props {
  records: StatementRecord[];
  loading?: boolean;
  onView?: (record: StatementRecord) => void;
  onPdf?: (record: StatementRecord) => void;
  pagination?: React.ReactNode;
}

const columns = [
  { label: "Customer / Venue", width: "w-52", align: "text-left" },
  { label: "Statement Date/Month", width: "w-40", align: "text-center" },
  { label: "Total Invoices (For The Month)", width: "w-48", align: "text-center" },
  { label: "Monthly Total Spent", width: "w-40", align: "text-center" },
  { label: "Credit Notes", width: "w-32", align: "text-center" },
  { label: "Action", width: "w-36", align: "text-right pr-6 sm:pr-8" },
];

export default function SupplierStatementRecords({
  records,
  loading = false,
  onView,
  onPdf,
  pagination,
}: Props) {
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
      <div className="flex items-center justify-between">
        <h2 className="font-cormorant text-xl sm:text-2xl font-bold text-[#0A0A0A] tracking-tight">
          Statement Records
        </h2>
        {hasRecords && (
          <span className="text-xs sm:text-sm text-[#64748B] font-cormorant">
            Showing {records.length} {records.length === 1 ? "statement" : "statements"}
          </span>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#F4F4F4] bg-white shadow-xs min-h-75">
        <div className="overflow-x-auto scrollbar-none">
          <table className="table-fixed w-full min-w-195 border-separate border-spacing-0 font-cormorant text-left">
            <colgroup>
              <col className="w-[22%]" />
              <col className="w-[14%]" />
              <col className="w-[18%]" />
              <col className="w-[16%]" />
              <col className="w-[10%]" />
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
              {loading ? (
                // Skeleton loading state
                Array.from({ length: 4 }).map((_, idx) => (
                  <tr key={idx} className="border-b border-[#F0F0F0] animate-pulse">
                    <td className="px-4 sm:px-6 py-4">
                      <div className="h-4 bg-gray-200 rounded w-32" />
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-center">
                      <div className="h-4 bg-gray-200 rounded w-24 mx-auto" />
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-center">
                      <div className="h-4 bg-gray-200 rounded w-20 mx-auto" />
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-center">
                      <div className="h-4 bg-gray-200 rounded w-16 mx-auto" />
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-center">
                      <div className="h-4 bg-gray-200 rounded w-8 mx-auto" />
                    </td>
                    <td className="px-4 sm:px-6 py-4 text-center">
                      <div className="h-4 bg-gray-200 rounded w-14 mx-auto" />
                    </td>
                  </tr>
                ))
              ) : hasRecords ? (
                records.map((record, index) => (
                  <SupplierStatementCard
                    key={record?.id ?? index}
                    record={record}
                    onView={onView}
                    onPdf={onPdf}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-20 text-center text-sm sm:text-base font-cormorant text-[#94A3B8]"
                  >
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

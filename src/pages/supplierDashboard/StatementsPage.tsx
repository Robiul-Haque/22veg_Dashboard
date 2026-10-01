import { useState } from "react";
import MonthRangeFilter from "../../components/ui/MonthRangeFilter";
import StatsCards from "../../components/ui/StatsCards";
import Pagination from "../../components/ui/Pagination";
import { OrderHeader } from "../../components/supplierDashboard/OrderHeader";
import SupplierStatementRecords from "../../components/supplierDashboard/Statements/SupplierStatementRecords";
import { useGetStatementsQuery } from "../../redux/api/statementApi";
import { generateInvoicePDF, printInvoicePDF } from "../../lib/generateInvoicePDF";
import { toStatementInvoiceMock } from "../../lib/orderPdf";
import InvoicePreviewModal from "../../components/ui/InvoicePreviewModal";
import type { StatementRecord } from "../../types/statement";

export default function SupplierStatementsPage() {
  const [fromMonth, setFromMonth] = useState("20 May 26");
  const [toMonth, setToMonth] = useState("20 June 26");
  const [appliedFilters, setAppliedFilters] = useState<{
    fromMonth?: string;
    toMonth?: string;
  }>({});

  const [page, setPage] = useState(1);
  const limit = 10;

  const { data: response, isLoading, isFetching } = useGetStatementsQuery({
    page,
    limit,
    fromMonth: appliedFilters.fromMonth,
    toMonth: appliedFilters.toMonth,
  });

  const records: StatementRecord[] = response?.data?.records || [];
  const stats = response?.data?.stats || [
    { title: "Total Invoice", value: 0 },
    { title: "Credit Notes", value: 0 },
    { title: "Total Transactions", value: "£0.00" },
  ];
  const totalPages = response?.meta?.totalPages || 1;

  const [selectedRecord, setSelectedRecord] = useState<StatementRecord | null>(null);

  const handleSearch = () => {
    setPage(1);
    setAppliedFilters({
      fromMonth,
      toMonth,
    });
  };

  const handleClearFilter = () => {
    setPage(1);
    setFromMonth("20 May 26");
    setToMonth("20 June 26");
    setAppliedFilters({});
  };

  const handleView = (record: StatementRecord) => {
    setSelectedRecord(record);
  };

  const handlePdf = (record: StatementRecord) => {
    generateInvoicePDF(toStatementInvoiceMock(record), {
      documentTitle: "MONTHLY STATEMENT",
    });
  };

  const handlePrintPdf = (record: StatementRecord) => {
    printInvoicePDF(toStatementInvoiceMock(record), {
      documentTitle: "MONTHLY STATEMENT",
    });
  };

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
      <OrderHeader
        title="Statements"
        subtitle="View monthly account summaries, invoices, credit notes, and transaction history."
      />

      <div className="space-y-2">
        <MonthRangeFilter
          fromMonth={fromMonth}
          toMonth={toMonth}
          onFromMonthChange={setFromMonth}
          onToMonthChange={setToMonth}
          onSearch={handleSearch}
        />
        {(appliedFilters.fromMonth || appliedFilters.toMonth) && (
          <div className="flex items-center justify-between px-2 text-sm text-[#64748B] font-cormorant">
            <span>
              Filtering from <strong>{appliedFilters.fromMonth}</strong> to{" "}
              <strong>{appliedFilters.toMonth}</strong>
            </span>
            <button
              onClick={handleClearFilter}
              className="text-forest-green hover:underline cursor-pointer font-medium"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      <StatsCards items={stats} />

      <SupplierStatementRecords
        records={records}
        loading={isLoading || isFetching}
        onView={handleView}
        onPdf={handlePdf}
        pagination={
          totalPages > 1 && (
            <div className="pt-4">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onChange={setPage}
                loading={isLoading || isFetching}
              />
            </div>
          )
        }
      />

      {selectedRecord && (
        <InvoicePreviewModal
          title={`Statement Preview  ${selectedRecord.venueName || selectedRecord.supplierName} (${selectedRecord.statementMonth})`}
          invoice={toStatementInvoiceMock(selectedRecord)}
          onDownload={() => handlePdf(selectedRecord)}
          onPrint={() => handlePrintPdf(selectedRecord)}
          onClose={() => setSelectedRecord(null)}
        />
      )}
    </div>
  );
}

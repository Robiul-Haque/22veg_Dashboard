import { useState } from "react";
import { useLocation } from "react-router-dom";
import MonthRangeFilter from "../../components/ui/MonthRangeFilter";
import StatsCards from "../../components/ui/StatsCards";
import Pagination from "../../components/ui/Pagination";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import { OrderHeader } from "../../components/supplierDashboard/OrderHeader";
import StatementRecords from "../../components/venueDashboard/Statements/StatementRecords";
import { useStatements } from "../../hooks/useStatements";
import { generateInvoicePDF, printInvoicePDF } from "../../lib/generateInvoicePDF";
import { toStatementInvoiceMock } from "../../lib/orderPdf";
import InvoicePreviewModal from "../../components/ui/InvoicePreviewModal";
import { useAppSelector } from "../../redux/hook";
import { TableSkeleton } from "../../components/ui/skeletons";

export default function StatementsPage() {
  const user = useAppSelector((state) => state.auth.user);
  const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

  const location = useLocation();
  const isSupplier = location.pathname.includes("/supplier");

  const {
    loading,

    stats,
    records,

    fromMonth,
    toMonth,

    setFromMonth,
    setToMonth,

    handleSearch,

    page,
    setPage,
    totalPages,
  } = useStatements();

  const [selectedRecord, setSelectedRecord] = useState<any | null>(null);

  const handleView = (record: any) => {
    setSelectedRecord(record);
  };

  const handlePdf = (record: any) => {
    generateInvoicePDF(toStatementInvoiceMock(record), {
      documentTitle: "MONTHLY STATEMENT",
    });
  };

  const handlePrintPdf = (record: any) => {
    printInvoicePDF(toStatementInvoiceMock(record), {
      documentTitle: "MONTHLY STATEMENT",
    });
  };

  if (loading && records.length === 0) {
    return (
      <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
        {isSupplier ? (
          <OrderHeader
            title="Statements"
            subtitle="View monthly account summaries, invoices, credit notes, and transaction history."
          />
        ) : (
          <WelcomeHeader userName={userFirstName} />
        )}
        <TableSkeleton showKpis={true} kpiCount={3} rowCount={6} />
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
      {isSupplier ? (
        <OrderHeader
          title="Statements"
          subtitle="View monthly account summaries, invoices, credit notes, and transaction history."
        />
      ) : (
        <WelcomeHeader
          userName={userFirstName}
        />
      )}

      <MonthRangeFilter
        fromMonth={fromMonth}
        toMonth={toMonth}
        onFromMonthChange={setFromMonth}
        onToMonthChange={setToMonth}
        onSearch={handleSearch}
      />

      <StatsCards items={stats} />

      <StatementRecords
        records={records}
        onView={handleView}
        onPdf={handlePdf}
        pagination={
          totalPages > 1 && (
            <div className="pt-4">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onChange={setPage}
                loading={loading}
              />
            </div>
          )
        }
      />

      {selectedRecord && (
        <InvoicePreviewModal
          title={`Statement Preview — ${selectedRecord.supplierName} (${selectedRecord.statementMonth})`}
          invoice={toStatementInvoiceMock(selectedRecord)}
          onDownload={() => handlePdf(selectedRecord)}
          onPrint={() => handlePrintPdf(selectedRecord)}
          onClose={() => setSelectedRecord(null)}
        />
      )}
    </div>
  );
}
import MonthRangeFilter from "../../components/ui/MonthRangeFilter";
import StatsCards from "../../components/ui/StatsCards";
import Pagination from "../../components/ui/Pagination";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import StatementRecords from "../../components/venueDashboard/Statements/StatementRecords";
import { useStatements } from "../../hooks/useStatements";

export default function StatementsPage() {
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

  const handleView = (record: any) => {
    console.log(record);
  };

  const handlePdf = (record: any) => {
    console.log(record);
  };

  return (
    <div className="space-y-8 font-cormorant">
      <WelcomeHeader
        userName="Sarah"
        onCreateOrder={() => { }}
        onNotification={() => { }}
      />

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
      />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onChange={setPage}
        loading={loading}
        className="mt-8"
      />
    </div>
  );
}
import { useState } from "react";
import StatsCards from "../../components/ui/StatsCards";
import Tabs from "../../components/ui/Tabs";
import InvoiceRecords from "../../components/venueDashboard/InvoicePage/InvoiceRecords";
import Pagination from "../../components/ui/Pagination";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import MonthRangeFilter from "../../components/ui/MonthRangeFilter";

import useInvoice from "../../hooks/useInvoice";

export const InvoicesPage = () => {
  const {
    stats,

    tabs,
    activeTab,
    setActiveTab,

    invoices,

    page,
    setPage,
    totalPages,
  } = useInvoice();

  // Month range state (mirrors the Statements page flow)
  const [fromMonth, setFromMonth] = useState("May 2026");
  const [toMonth, setToMonth] = useState("June 2026");

  const handleSearch = () => {
    setPage(1);
  };

  return (
    <div className="space-y-8 font-cormorant">
      <WelcomeHeader
        userName="Sarah"
        onCreateOrder={() => { }}
        onNotification={() => { }}
      />

      {/* Month Range Filter — same section as the Statements page */}
      <MonthRangeFilter
        fromMonth={fromMonth}
        toMonth={toMonth}
        onFromMonthChange={setFromMonth}
        onToMonthChange={setToMonth}
        onSearch={handleSearch}
      />

      <StatsCards items={stats} />

      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Desktop */}
      <InvoiceRecords data={invoices} />

      {/* Mobile */}
      {/* <InvoiceRecordsCard data={invoices} /> */}

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onChange={setPage}
        className="mt-8"
      />
    </div>
  );
}
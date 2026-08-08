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
  } = useInvoice({ role: "venue" });

  // Date range filter state matching Figma ("20 May 26", "20 June 26")
  const [fromMonth, setFromMonth] = useState("20 May 26");
  const [toMonth, setToMonth] = useState("20 June 26");

  const handleSearch = () => {
    setPage(1);
  };

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
      <WelcomeHeader
        userName="Sarah"
        onNotification={() => { }}
      />

      {/* Date Range Filter */}
      <MonthRangeFilter
        fromMonth={fromMonth}
        toMonth={toMonth}
        onFromMonthChange={setFromMonth}
        onToMonthChange={setToMonth}
        onSearch={handleSearch}
      />

      {/* 3 Stat Cards */}
      <StatsCards items={stats} />

      {/* Category Tabs & Table Section */}
      <section className="space-y-4">
        <div className="flex items-center">
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            onChange={setActiveTab}
          />
        </div>

        {/* Invoice Records Table */}
        <InvoiceRecords data={invoices} />

        {/* Pagination */}
        {totalPages > 0 && (
          <div className="pt-2">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onChange={setPage}
            />
          </div>
        )}
      </section>
    </div>
  );
};

export default InvoicesPage;
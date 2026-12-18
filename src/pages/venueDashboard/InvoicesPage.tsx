import { useState } from "react";
import StatsCards from "../../components/ui/StatsCards";
import Tabs from "../../components/ui/Tabs";
import InvoiceRecords from "../../components/venueDashboard/InvoicePage/InvoiceRecords";
import Pagination from "../../components/ui/Pagination";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";
import MonthRangeFilter from "../../components/ui/MonthRangeFilter";

import { useAppSelector } from "../../redux/hook";
import useInvoice from "../../hooks/useInvoice";
import { TableSkeleton } from "../../components/ui/skeletons";

export const InvoicesPage = () => {
  const user = useAppSelector((state) => state.auth.user);
  const userFirstName = user?.fullName?.trim()?.split(' ')[0] || user?.company?.companyName || 'Venue';

  const { stats, tabs, activeTab, setActiveTab, invoices, page, setPage, totalPages, isLoading } = useInvoice({ role: "venue" });
  const [fromMonth, setFromMonth] = useState("20 May 26");
  const [toMonth, setToMonth] = useState("20 June 26");

  const handleSearch = () => {
    setPage(1);
  };

  if (isLoading && invoices.length === 0) {
    return (
      <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
        <WelcomeHeader userName={userFirstName} />
        <TableSkeleton showKpis={true} kpiCount={3} rowCount={6} />
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6 font-cormorant text-left">
      <WelcomeHeader
        userName={userFirstName}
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

      {/* Category Tabs & Table Section Card */}
      <section className="bg-white rounded-3xl p-4 sm:p-6 flex flex-col gap-6 border border-[#F4F4F4] shadow-xs">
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
        {totalPages > 1 && (
          <div className="pt-4">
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

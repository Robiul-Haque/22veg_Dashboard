import StatsCards from "../../components/ui/StatsCards";
import Tabs from "../../components/ui/Tabs";
import InvoiceRecords from "../../components/venueDashboard/InvoicePage/InvoiceRecords";
import InvoiceRecordsCard from "../../components/venueDashboard/InvoicePage/InvoiceRecordsCard";
import InvoiceTabs from "../../components/venueDashboard/InvoicePage/InvoiceTabs";
import Pagination from "../../components/venueDashboard/orders/Pagination";
import WelcomeHeader from "../../components/venueDashboard/orders/WelcomeHeader";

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

  return (
    <div className="space-y-8 font-cormorant">
      <WelcomeHeader
        userName="Sarah"
        onCreateOrder={() => { }}
        onNotification={() => { }}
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
      <InvoiceRecordsCard data={invoices} />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onChange={setPage}
      />
    </div>
  );
}
import Card from "../../ui/Card";
import SearchInput from "../../ui/SearchInput";
import SortDropdown from "./SortDropdown";
import Tabs from "../../ui/Tabs";

const ORDER_TABS = [
  { id: "all", label: "All Order History" },
  { id: "confirm", label: "Delivery Confirmation" },
  { id: "invoice", label: "Invoices" },
  { id: "credit", label: "Credit Notes" },
  { id: "disputes", label: "Disputes" },
];

interface Props {
  search: string;
  onSearch: (value: string) => void;
  sortBy: string;
  onSort: (value: string) => void;
  tab: string;
  onTab: (value: string) => void;
}

const Header = ({ search, onSearch, sortBy, onSort, tab, onTab }: Props) => {
  return (
    <Card className="p-4 sm:p-6 flex flex-col gap-5 sm:gap-6 font-cormorant text-left">
      {/* Title & Subtitle */}
      <div className="space-y-1">
        <h2 className="text-[28px] sm:text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
          Orders
        </h2>

        <p className="max-w-2xl text-[#64748B] text-sm sm:text-base font-normal leading-6 font-cormorant">
          Track deliveries, invoices, credit notes and claim requests.
        </p>
      </div>

      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 w-full">
        {/* Filter Tabs Pills Container */}
        <div className="w-full xl:w-auto overflow-x-auto scrollbar-none py-0.5 shrink-0">
          <Tabs
            tabs={ORDER_TABS}
            activeTab={tab}
            onChange={onTab}
            className="w-full xl:w-auto"
          />
        </div>

        {/* Search & Sort Dropdown */}
        <div className="flex flex-row items-center gap-2 sm:gap-3 w-full xl:w-auto">
          <SearchInput
            value={search}
            onChange={onSearch}
            className="flex-1 min-w-0 xl:w-64"
          />

          <SortDropdown
            value={sortBy}
            onChange={onSort}
            className="shrink-0 min-w-32 sm:min-w-36"
          />
        </div>
      </div>
    </Card>
  );
};

export default Header;
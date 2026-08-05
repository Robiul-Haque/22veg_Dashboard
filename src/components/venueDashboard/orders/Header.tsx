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
    <Card className="space-y-6 p-5 lg:p-6">
      {/* Title & Subtitle */}
      <div className="space-y-1.5">
        <h2 className="text-[32px] font-bold text-neutral-dark font-cormorant tracking-tight">
          Orders
        </h2>

        <p className="max-w-lg text-[#64748B] text-[16px] font-normal leading-6 font-cormorant">
          Track deliveries, invoices, credit notes and claim requests.
        </p>
      </div>

      <div className="flex items-center justify-between w-full">
        {/* Tabs */}
        <Tabs
          tabs={ORDER_TABS}
          activeTab={tab}
          onChange={onTab}
        />

        {/* Search & Sort Dropdown (Below title & subtitle) */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchInput
            value={search}
            onChange={onSearch}
            className="w-full sm:w-75"
          />

          <SortDropdown
            value={sortBy}
            onChange={onSort}
            className="w-full sm:w-40"
          />
        </div>
      </div>
    </Card>
  );
};

export default Header;
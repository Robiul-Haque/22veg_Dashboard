import Card from "../../ui/Card";
import SearchInput from "../../ui/SearchInput";
import SortDropdown from "./SortDropdown";
import OrderTabs from "./OrderTabs";

interface Props {
  search: string;
  onSearch: (value: string) => void;

  sortBy: string;
  onSort: (value: string) => void;

  tab: string;
  onTab: (value: string) => void;
}

const Header = ({
  search,
  onSearch,
  sortBy,
  onSort,
  tab,
  onTab,
}: Props) => {
  return (
    <Card className="space-y-6 p-5 lg:p-6">
      {/* Top Section */}
      <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        {/* Title */}
        <div className="space-y-1">
          <h2 className="font-cormorant text-[30px] font-semibold leading-none text-[#363B54] lg:text-[32px]">
            Orders
          </h2>

          <p className="max-w-lg text-sm leading-6 text-[#64748B]">
            Track deliveries, invoices, credit notes and claim requests.
          </p>
        </div>

        {/* Actions */}
        <div className="flex w-full flex-col gap-3 sm:flex-row xl:w-auto">
          <SearchInput
            value={search}
            onChange={onSearch}
            className="w-full sm:w-[300px]"
          />

          <SortDropdown
            value={sortBy}
            onChange={onSort}
            className="w-full sm:w-[180px]"
          />
        </div>
      </div>

      {/* Tabs */}
      <OrderTabs
        value={tab}
        onChange={onTab}
      />
    </Card>
  );
};

export default Header;
// components/venueDashboard/createOrder/CreateOrderHeader.tsx

import Button from "../../ui/Button";
import SearchInput from "../../ui/SearchInput";
import SortDropdown from "../orders/SortDropdown";

interface Props {
  search: string;
  onSearch: (value: string) => void;

  sortBy: string;
  onSort: (value: string) => void;

  onCompare: () => void;
}

const CreateOrderHeader = ({
  search,
  onSearch,
  sortBy,
  onSort,
  onCompare,
}: Props) => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="font-cormorant text-[30px] font-semibold leading-none text-[#363B54]">
            Create New Order
          </h1>

          <p className="mt-2 text-sm text-[#64748B]">
            Search products and create a new supplier order.
          </p>
        </div>

        <Button
          variant="primary"
          className="h-11 px-6"
          onClick={onCompare}
        >
          Compare Products
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <SearchInput
            value={search}
            onChange={onSearch}
            placeholder="Search Products..."
            className="w-full sm:max-w-[320px]"
          />

          <SortDropdown
            value={sortBy}
            onChange={onSort}
          />
        </div>

        <div className="flex items-center gap-2 text-sm text-[#64748B]">
          <span>Showing Products</span>

          <span className="rounded-full bg-[#EEF7F1] px-3 py-1 font-semibold text-primary">
            All
          </span>
        </div>
      </div>
    </div>
  );
};

export default CreateOrderHeader;
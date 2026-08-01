import SearchInput from "../../../ui/SearchInput";

interface Props {
  search: string;
  onSearch: (value: string) => void;
}

const PreviousOrderHeader = ({
  search,
  onSearch,
}: Props) => {
  return (
    <div className="rounded-3xl bg-white p-6 sm:p-6">
      <SearchInput
        value={search}
        onChange={onSearch}
        placeholder='Search products... e.g. "Tomato"'
        className="w-full"
      />
    </div>
  );
};

export default PreviousOrderHeader;
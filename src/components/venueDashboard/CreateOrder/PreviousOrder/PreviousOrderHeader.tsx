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
    <div className="p-6 bg-white rounded-3xl">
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
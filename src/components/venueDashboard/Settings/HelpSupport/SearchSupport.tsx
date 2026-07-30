import { Search } from "lucide-react";

interface Props {
  search: string;
  setSearch: (v: string) => void;
}

export default function SearchSupport({ search, setSearch }: Props) {
  return (
    <div className="relative">
      <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search (e.g. 'invoice')"
        className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 font-cormorant text-sm text-[#374151] placeholder:text-[#9CA3AF] outline-none transition focus:border-[#013220]/40 focus:shadow-[0_0_0_3px_rgba(1,50,32,0.06)]"
      />
    </div>
  );
}

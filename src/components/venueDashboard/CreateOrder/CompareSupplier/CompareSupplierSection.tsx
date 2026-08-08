import { useState } from "react";
import { Search } from "lucide-react";

import SupplierGrid from "./SupplierGrid";
import Tabs from "../../../ui/Tabs";

import mockSupplierData from "../../../../data/mockSupplierData";

const SUPPLIER_TABS = ["All", "Best Value", "Second Best Value", "Best Reviews"];

export default function CompareSupplierSection() {
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const filteredSuppliers = mockSupplierData.filter((supplier: any) => {
    const matchSearch = search.trim() === "" || supplier.name.toLowerCase().includes(search.toLowerCase());
    if (!matchSearch) return false;

    switch (activeTab) {
      case "All":
        return true;

      case "Best Value":
        return supplier.badges.some(
          (badge: any) => badge.label === "Best Value"
        );

      case "Second Best Value":
        return supplier.badges.some(
          (badge: any) =>
            badge.label === "Second Best Value"
        );

      case "Best Reviews":
        return supplier.badges.some(
          (badge: any) =>
            badge.label === "Highest Rated"
        );

      default:
        return true;
    }
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs
          tabs={SUPPLIER_TABS}
          activeTab={activeTab}
          onChange={setActiveTab}
          className="w-full sm:w-auto"
        />

        {/* Search Suppliers */}
        <div className="relative w-full sm:w-72">
          <Search
            size={16}
            strokeWidth={1.7}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search suppliers..."
            className="h-10 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-4 font-cormorant text-base text-[#363B54] outline-none transition placeholder:text-[#9CA3AF] focus:border-forest-green focus:ring-2 focus:ring-forest-green/20"
          />
        </div>
      </div>

      <SupplierGrid suppliers={filteredSuppliers} />
    </div>
  );
}
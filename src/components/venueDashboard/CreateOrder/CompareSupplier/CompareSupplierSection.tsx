import { useState } from "react";

import SupplierGrid from "./SupplierGrid";
import SupplierTabs from "./SupplierTabs";

import mockSupplierData from "../../../../data/mockSupplierData";

export default function CompareSupplierSection() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredSuppliers = mockSupplierData.filter((supplier: any) => {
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
      <SupplierTabs
        value={activeTab}
        onChange={setActiveTab}
      />

      <SupplierGrid suppliers={filteredSuppliers} />
    </div>
  );
}
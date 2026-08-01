import { useState } from "react";

import SupplierGrid from "./SupplierGrid";
import Tabs from "../../../ui/Tabs";

import mockSupplierData from "../../../../data/mockSupplierData";

const SUPPLIER_TABS = ["All", "Best Value", "Second Best Value", "Best Reviews"];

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
      <Tabs
        tabs={SUPPLIER_TABS}
        activeTab={activeTab}
        onChange={setActiveTab}
        className="w-full"
      />

      <SupplierGrid suppliers={filteredSuppliers} />
    </div>
  );
}
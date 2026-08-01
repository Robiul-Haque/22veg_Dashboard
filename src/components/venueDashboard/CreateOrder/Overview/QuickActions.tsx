import { useNavigate } from "react-router-dom";
import QuickActionCard from "./QuickActionCard";
import { ClipboardList, PackageSearch, Star, LayoutTemplate } from "lucide-react";

const QuickActions = () => {
  const navigate = useNavigate();

  return (
    <div className="grid gap-6 md:grid-cols-2 2xl:grid-cols-4">
      <QuickActionCard
        icon={PackageSearch}
        title="Search Products"
        description="Browse the catalogue to choose products."
        buttonText="Start Search"
        onClick={() => navigate("/dashboard/venue/start-search")}
      />

      <QuickActionCard
        icon={ClipboardList}
        title="Previous Orders"
        description="Repeat a past order, We'll re-calculate the best prices for today,"
        buttonText="View History"
        onClick={() => navigate("/dashboard/venue/previous-order")}
      />

      <QuickActionCard
        icon={Star}
        title="Favourites"
        description="Quickly select items from your saved favorites list."
        buttonText="Go to Favourites"
        onClick={() => navigate("/dashboard/venue/favourites")}
      />

      <QuickActionCard
        icon={LayoutTemplate}
        title="Create custom template for your orders"
        description="Create, edit, and reuse order templates whenever you need them."
        buttonText="Go to Templates"
        onClick={() => navigate("/dashboard/venue/favourites?tab=templates")}
      />
    </div>
  );
};

export default QuickActions;